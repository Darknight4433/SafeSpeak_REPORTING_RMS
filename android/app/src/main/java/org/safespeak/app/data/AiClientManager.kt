package org.safespeak.app.data

import android.util.Log
import com.google.gson.Gson
import com.google.gson.JsonObject
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.Response
import okhttp3.WebSocket
import okhttp3.WebSocketListener
import java.net.DatagramPacket
import java.net.DatagramSocket
import java.net.InetSocketAddress
import java.util.concurrent.TimeUnit

data class AiChatMessage(
    val id: String,
    val sender: String, // "child" or "ai"
    val text: String,
    val emotion: String? = null
)

object AiClientManager {
    private const val TAG = "SafeSpeakAiClient"
    private const val UDP_DISCOVERY_PORT = 8767
    private const val STATIC_HOSTNAME = "desktop-4l1f9jg.local"
    private const val DEFAULT_WS_PORT = 8766

    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    private val gson = Gson()
    private val client = OkHttpClient.Builder()
        .readTimeout(0, TimeUnit.MILLISECONDS)
        .connectTimeout(4, TimeUnit.SECONDS)
        .build()

    private var webSocket: WebSocket? = null
    private var discoveryRunning = false

    private val _isConnected = MutableStateFlow(false)
    val isConnected: StateFlow<Boolean> = _isConnected.asStateFlow()

    private val _connectedHost = MutableStateFlow<String?>(null)
    val connectedHost: StateFlow<String?> = _connectedHost.asStateFlow()

    private val _isThinking = MutableStateFlow(false)
    val isThinking: StateFlow<Boolean> = _isThinking.asStateFlow()

    private val _messages = MutableStateFlow<List<AiChatMessage>>(
        listOf(
            AiChatMessage(
                id = "welcome",
                sender = "ai",
                text = "Hi Alex! I'm SafeSpeak AI. You can talk to me about your school day, things that made you happy, or anything that feels a little heavy. I'm right here with you.",
                emotion = "warm"
            )
        )
    )
    val messages: StateFlow<List<AiChatMessage>> = _messages.asStateFlow()

    fun startAutoDiscovery() {
        if (discoveryRunning || _isConnected.value) return
        discoveryRunning = true

        // 1. Try static mDNS hostname directly (desktop-4l1f9jg.local:8765)
        scope.launch {
            try {
                connect(STATIC_HOSTNAME, DEFAULT_WS_PORT)
            } catch (_: Exception) {}
        }

        // 2. Listen for laptop UDP auto-discovery beacon on port 8767 in parallel
        scope.launch {
            var socket: DatagramSocket? = null
            try {
                socket = DatagramSocket(null).apply {
                    reuseAddress = true
                    bind(InetSocketAddress(UDP_DISCOVERY_PORT))
                    soTimeout = 5000
                }
                val buf = ByteArray(1024)
                while (discoveryRunning && !_isConnected.value) {
                    try {
                        val packet = DatagramPacket(buf, buf.size)
                        socket.receive(packet)
                        val jsonStr = String(packet.data, 0, packet.length, Charsets.UTF_8)
                        val obj = gson.fromJson(jsonStr, JsonObject::class.java)
                        if (obj?.get("service")?.asString == "safespeak_ai") {
                            val laptopIp = packet.address.hostAddress ?: continue
                            val wsPort = obj.get("companion_ws_port")?.asInt ?: DEFAULT_WS_PORT
                            Log.d(TAG, "Discovered SafeSpeak Companion AI via UDP at $laptopIp:$wsPort")
                            connect(laptopIp, wsPort)
                            break
                        }
                    } catch (_: Exception) {
                        // Timeout or parse error, continue listening
                    }
                }
            } catch (e: Exception) {
                Log.w(TAG, "UDP discovery listener error: ${e.message}")
            } finally {
                try { socket?.close() } catch (_: Exception) {}
                discoveryRunning = false
            }
        }
    }

    fun connect(host: String, port: Int = 8765) {
        if (_isConnected.value && _connectedHost.value == "$host:$port") return
        try { webSocket?.close(1000, "Reconnecting") } catch (_: Exception) {}

        val wsUrl = "ws://$host:$port"
        val request = Request.Builder().url(wsUrl).build()

        webSocket = client.newWebSocket(request, object : WebSocketListener() {
            override fun onOpen(webSocket: WebSocket, response: Response) {
                Log.d(TAG, "Connected to SafeSpeak AI at $wsUrl")
                _isConnected.value = true
                _connectedHost.value = "$host:$port"
                discoveryRunning = false
            }

            override fun onMessage(webSocket: WebSocket, text: String) {
                try {
                    val obj = gson.fromJson(text, JsonObject::class.java) ?: return
                    when (obj.get("type")?.asString) {
                        "agent_thinking" -> {
                            _isThinking.value = true
                        }
                        "agent_stream_sentence" -> {
                            _isThinking.value = false
                            val sentence = obj.get("sentence")?.asString?.trim() ?: return
                            if (sentence.isNotEmpty()) {
                                // Skip duplicate bilingual initial greeting if we already have welcome message
                                val current = _messages.value
                                if (current.size == 1 && sentence.contains("English or Malayalam")) {
                                    return
                                }
                                _messages.value = current + AiChatMessage(
                                    id = "${System.currentTimeMillis()}_${current.size}",
                                    sender = "ai",
                                    text = sentence,
                                    emotion = obj.get("detected_emotion")?.asString
                                )
                            }
                        }
                        "student_speech_transcribed" -> {
                            val transcribed = obj.get("text")?.asString?.trim() ?: return
                            if (transcribed.isNotEmpty()) {
                                _messages.value = _messages.value + AiChatMessage(
                                    id = "${System.currentTimeMillis()}_stt",
                                    sender = "child",
                                    text = transcribed
                                )
                            }
                        }
                    }
                } catch (e: Exception) {
                    Log.w(TAG, "WebSocket message parse error: ${e.message}")
                }
            }

            override fun onFailure(webSocket: WebSocket, t: Throwable, response: Response?) {
                Log.w(TAG, "WebSocket connection failed: ${t.message}")
                _isConnected.value = false
                _isThinking.value = false
                startAutoDiscovery()
            }

            override fun onClosed(webSocket: WebSocket, code: Int, reason: String) {
                _isConnected.value = false
                _isThinking.value = false
            }
        })
    }

    fun sendTextMessage(text: String) {
        val clean = text.trim()
        if (clean.isEmpty()) return

        _messages.value = _messages.value + AiChatMessage(
            id = "${System.currentTimeMillis()}_child",
            sender = "child",
            text = clean
        )

        val ws = webSocket
        if (ws != null && _isConnected.value) {
            val payload = gson.toJson(mapOf("type" to "student_speech", "text" to clean))
            ws.send(payload)
        } else {
            // Re-trigger discovery and show gentle offline message
            startAutoDiscovery()
            _messages.value = _messages.value + AiChatMessage(
                id = "${System.currentTimeMillis()}_offline",
                sender = "ai",
                text = "I heard you! I'm still connecting to the SafeSpeak AI server on your Wi-Fi — make sure both your phone and laptop are on the same network.",
                emotion = "supportive"
            )
        }
    }
}
