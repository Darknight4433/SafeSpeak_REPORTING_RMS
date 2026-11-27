package org.safespeak.app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

data class ChatMessage(
    val id: String,
    val sender: String, // "child" or "ai"
    val text: String,
    val emotion: String? = null
)

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun TalkScreen(
    pairedHost: String?,
    pairedPort: Int?
) {
    var inputText by remember { mutableStateOf("") }
    var isListening by remember { mutableStateOf(false) }
    val primaryTeal = Color(0xFF0F766E)

    val messages = remember {
        mutableStateListOf(
            ChatMessage("1", "ai", "Hi Alex! I'm SafeSpeak AI. You can talk to me about your school day, things that made you happy, or anything that feels a little heavy. I'm right here with you.", "warm"),
            ChatMessage("2", "child", "Nobody really talked to me at school today.", null),
            ChatMessage("3", "ai", "That sounds like a day when you might have felt left out. Was it something that happened during class, at lunch, or throughout the day?", "empathetic")
        )
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(Color(0xFFF8FAFC))
    ) {
        // Top Bar with Pairing Status
        Surface(
            color = Color.White,
            shadowElevation = 2.dp,
            modifier = Modifier.fillMaxWidth()
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 20.dp, vertical = 12.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Box(
                        modifier = Modifier
                            .size(10.dp)
                            .background(Color(0xFF10B981), shape = CircleShape)
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                    Text(
                        text = if (!pairedHost.isNullOrEmpty()) "Connected to Local AI (${pairedHost})" else "SafeSpeak AI Companion",
                        fontSize = 13.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = Color(0xFF334155)
                    )
                }

                // Help line badge
                SuggestionChip(
                    onClick = { /* Call 1098 child helpline */ },
                    label = { Text("Helpline 1098", fontSize = 11.sp, fontWeight = FontWeight.Bold) },
                    colors = SuggestionChipDefaults.suggestionChipColors(
                        containerColor = Color(0xFFFEE2E2),
                        labelColor = Color(0xFFB91C1C)
                    )
                )
            }
        }

        // Message List
        LazyColumn(
            modifier = Modifier
                .weight(1f)
                .fillMaxWidth()
                .padding(horizontal = 16.dp, vertical = 12.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            items(messages) { msg ->
                val isAi = msg.sender == "ai"
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = if (isAi) Arrangement.Start else Arrangement.End
                ) {
                    if (isAi) {
                        Box(
                            modifier = Modifier
                                .size(34.dp)
                                .clip(CircleShape)
                                .background(Color(0xFFCCFBF1)),
                            contentAlignment = Alignment.Center
                        ) {
                            Text("🤖", fontSize = 16.sp)
                        }
                        Spacer(modifier = Modifier.width(10.dp))
                    }

                    Surface(
                        color = if (isAi) Color.White else primaryTeal,
                        shape = RoundedCornerShape(
                            topStart = 16.dp,
                            topEnd = 16.dp,
                            bottomStart = if (isAi) 4.dp else 16.dp,
                            bottomEnd = if (isAi) 16.dp else 4.dp
                        ),
                        shadowElevation = 1.5.dp,
                        modifier = Modifier.widthIn(max = 280.dp)
                    ) {
                        Column(modifier = Modifier.padding(14.dp)) {
                            Text(
                                text = msg.text,
                                color = if (isAi) Color(0xFF1E293B) else Color.White,
                                fontSize = 14.5.sp,
                                lineHeight = 21.sp
                            )
                        }
                    }
                }
            }
        }

        // Bottom Input Area with Mic & Send
        Surface(
            color = Color.White,
            shadowElevation = 8.dp,
            modifier = Modifier.fillMaxWidth()
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(12.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                // Voice Mic Button
                IconButton(
                    onClick = { isListening = !isListening },
                    modifier = Modifier
                        .size(46.dp)
                        .background(
                            if (isListening) Color(0xFFEF4444) else Color(0xFFF1F5F9),
                            shape = CircleShape
                        )
                ) {
                    Icon(
                        imageVector = if (isListening) Icons.Default.MicOff else Icons.Default.Mic,
                        contentDescription = "Voice Input",
                        tint = if (isListening) Color.White else primaryTeal
                    )
                }

                Spacer(modifier = Modifier.width(8.dp))

                TextField(
                    value = inputText,
                    onValueChange = { inputText = it },
                    placeholder = { Text("Share what happened today...", color = Color(0xFF94A3B8), fontSize = 14.sp) },
                    modifier = Modifier
                        .weight(1f)
                        .height(52.dp),
                    shape = RoundedCornerShape(24.dp),
                    colors = TextFieldDefaults.colors(
                        focusedContainerColor = Color(0xFFF8FAFC),
                        unfocusedContainerColor = Color(0xFFF8FAFC),
                        focusedIndicatorColor = Color.Transparent,
                        unfocusedIndicatorColor = Color.Transparent
                    )
                )

                Spacer(modifier = Modifier.width(8.dp))

                IconButton(
                    onClick = {
                        if (inputText.isNotBlank()) {
                            val userText = inputText.trim()
                            messages.add(ChatMessage(System.currentTimeMillis().toString(), "child", userText))
                            inputText = ""

                            // Empathetic follow up
                            messages.add(
                                ChatMessage(
                                    (System.currentTimeMillis() + 1).toString(),
                                    "ai",
                                    "Thank you for sharing that with me. It takes courage to talk about how you feel. Do you want to unpack that together, or would you like to try a calming activity?",
                                    "supportive"
                                )
                            )
                        }
                    },
                    modifier = Modifier
                        .size(46.dp)
                        .background(primaryTeal, shape = CircleShape)
                ) {
                    Icon(Icons.Default.Send, contentDescription = "Send", tint = Color.White)
                }
            }
        }
    }
}
