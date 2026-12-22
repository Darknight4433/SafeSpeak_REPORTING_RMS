#!/usr/bin/env python3
"""
========================================================================================
SafeSpeak Agent 2 — Everyday Companion & Rehabilitation Support Server (Port 8766)
========================================================================================
Dedicated WebSocket AI agent for the SafeSpeak Mobile App (Android APK) and Web /#/app.
Shares the single local Ollama instance (http://127.0.0.1:11434, llama3.2:1b) with
Agent 1 (Phone Booth Reporting on port 8765) so both run simultaneously on low RAM.

Tuned for AMD Ryzen 7 5825U (8 physical cores, 16 GB RAM, 2 GB Radeon iGPU):
- num_thread: 8 (physical cores)
- num_ctx: 2048
- keep_alive: -1 (pinned in RAM for sub-second replies)
========================================================================================
"""

import os
import re
import sys
import json
import time
import socket
import base64
import asyncio
import threading
import urllib.request

OLLAMA_HOST = os.environ.get("OLLAMA_HOST_URL", "http://127.0.0.1:11434")
MODEL = os.environ.get("SAFESPEAK_MODEL", "llama3.2:1b")
COMPANION_WS_PORT = int(os.environ.get("SAFESPEAK_COMPANION_WS_PORT", 8766))
OLLAMA_NUM_THREADS = int(os.environ.get("SAFESPEAK_NUM_THREADS", min(8, os.cpu_count() or 4)))
OLLAMA_NUM_CTX = int(os.environ.get("SAFESPEAK_NUM_CTX", 2048))

COMPANION_SYSTEM_PROMPT = """You are SafeSpeak Companion, a warm, supportive, age-appropriate AI friend inside the SafeSpeak mobile app.
You help children with:
1. Everyday emotional support (school day, friendships, stress, hobbies, feeling heard).
2. Post-rehabilitation continuity (healthy routines, positive habits, goals, asking trusted adults or counsellors for help without shame).
3. Reflecting on interactive decision-making games and communication skills.

RULES:
- Keep replies warm, natural, and concise (1 to 3 short sentences, easy to read on a phone).
- Do NOT interrogate the child or act like a formal incident-reporting intake form.
- Do NOT ask multiple questions at once. Respect when the child wants to change the subject or stop.
- Never diagnose or profile the child, and never encourage hiding relapse, substance use, self-harm, or safety concerns from caring professionals.
- Never use markdown, asterisks, or bullet lists. Plain friendly text only."""


def get_lan_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"


def transcribe_audio_fallback(audio_bytes: bytes, language: str = "en") -> str:
    if not audio_bytes or len(audio_bytes) < 400:
        return ""
    try:
        import io
        import speech_recognition as sr
        recognizer = sr.Recognizer()
        with sr.AudioFile(io.BytesIO(audio_bytes)) as source:
            audio_data = recognizer.record(source)
        lang_code = "ml-IN" if language == "ml" else "en-IN"
        text = recognizer.recognize_google(audio_data, language=lang_code).strip()
        if text:
            print(f"🎙️ [App STT ({lang_code})] \"{text}\"")
        return text
    except Exception as e:
        print(f"⚠️ App STT error: {e}")
        return ""


def synthesize_tts_b64(text: str, language: str = "en"):
    try:
        import edge_tts
        clean_text = re.sub(r'[*_#`~]', '', text).strip()
        if not clean_text:
            return None
        has_ml = bool(re.search(r'[\u0d00-\u0d7f]', clean_text))
        voice = "ml-IN-SobhanaNeural" if (has_ml or language == "ml") else "en-IN-NeerjaExpressiveNeural"

        async def _gen():
            communicate = edge_tts.Communicate(clean_text, voice, rate="-2%", pitch="+1Hz")
            chunks = []
            async for chunk in communicate.stream():
                if chunk["type"] == "audio":
                    chunks.append(chunk["data"])
            return b"".join(chunks)

        loop = asyncio.new_event_loop()
        try:
            audio_bytes = loop.run_until_complete(_gen())
            return base64.b64encode(audio_bytes).decode("ascii") if audio_bytes else None
        finally:
            loop.close()
    except Exception as e:
        print(f"⚠️ App TTS error: {e}")
        return None


def stream_companion_chat(conversation_history, session_language="en"):
    system_prompt = COMPANION_SYSTEM_PROMPT
    if session_language == "ml":
        system_prompt += "\n\nRespond warmly in simple spoken Malayalam (മലയാളത്തിൽ സംസാരിക്കുക). Keep it 1-2 short sentences."

    messages = [{"role": "system", "content": system_prompt}]
    messages.extend(conversation_history[-14:])

    payload = json.dumps({
        "model": MODEL,
        "messages": messages,
        "stream": True,
        "keep_alive": -1,
        "options": {
            "temperature": 0.45,
            "top_p": 0.9,
            "num_predict": 140,
            "num_thread": OLLAMA_NUM_THREADS,
            "num_ctx": OLLAMA_NUM_CTX,
        },
    }).encode("utf-8")

    req = urllib.request.Request(
        f"{OLLAMA_HOST}/api/chat",
        data=payload,
        headers={"Content-Type": "application/json"},
    )

    try:
        with urllib.request.urlopen(req, timeout=30) as res:
            sentence_buffer = ""
            for line in res:
                if not line:
                    continue
                chunk = json.loads(line.decode("utf-8"))
                token = chunk.get("message", {}).get("content", "")
                sentence_buffer += token
                match = re.search(r"([.!?]+(\s+|$))", sentence_buffer)
                if match:
                    end_idx = match.end()
                    sentence = sentence_buffer[:end_idx].strip()
                    sentence_buffer = sentence_buffer[end_idx:]
                    if sentence:
                        yield sentence
            if sentence_buffer.strip():
                yield sentence_buffer.strip()
    except Exception as e:
        print(f"⚠️ Ollama error: {e}")
        yield "I'm here with you. Tell me more whenever you're ready, or we can try a breathing exercise or game together."


async def handle_client(websocket):
    client_ip = websocket.remote_address[0] if hasattr(websocket, "remote_address") else "unknown"
    print(f"\n🌱 [APP CONNECTED] Client connected from: {client_ip}")
    session_language = "en"
    conversation_history = []
    current_turn_task = None

    async def process_turn(user_text, include_audio=False):
        nonlocal session_language
        try:
            print(f"🧒 [App] \"{user_text}\"")
            conversation_history.append({"role": "user", "content": user_text})
            if re.search(r"\b(malayalam|മലയാളം|മലയാളത്തിൽ)\b|[\u0d00-\u0d7f]", user_text, re.IGNORECASE):
                session_language = "ml"

            await websocket.send(json.dumps({"type": "agent_thinking"}))
            loop = asyncio.get_running_loop()
            queue = asyncio.Queue()

            def producer():
                try:
                    for s in stream_companion_chat(conversation_history, session_language):
                        loop.call_soon_threadsafe(queue.put_nowait, s)
                finally:
                    loop.call_soon_threadsafe(queue.put_nowait, None)

            threading.Thread(target=producer, daemon=True).start()
            full_reply = ""
            while True:
                sentence = await queue.get()
                if sentence is None:
                    break
                full_reply += " " + sentence
                audio_b64 = None
                if include_audio:
                    audio_b64 = await loop.run_in_executor(None, synthesize_tts_b64, sentence, session_language)
                await websocket.send(json.dumps({
                    "type": "agent_stream_sentence",
                    "sentence": sentence,
                    "audio_base64": audio_b64,
                    "detected_emotion": "Supportive",
                    "is_final_turn": False,
                }))
            conversation_history.append({"role": "assistant", "content": full_reply.strip()})
            print(f"🤖 [Companion] \"{full_reply.strip()}\"")
        except asyncio.CancelledError:
            print("🛑 [App] Turn cancelled by new input.")
        except Exception as te:
            print(f"⚠️ Turn error: {te}")

    try:
        async for message in websocket:
            try:
                data = json.loads(message)
                msg_type = data.get("type", "student_speech")
                if msg_type == "set_language":
                    session_language = "ml" if data.get("language") == "ml" else "en"
                    await websocket.send(json.dumps({"type": "language_switched", "language": session_language}))
                    continue
                if msg_type == "barge_in":
                    if current_turn_task and not current_turn_task.done():
                        current_turn_task.cancel()
                    continue
                if msg_type in ("student_speech", "student_audio", "chat_message"):
                    if current_turn_task and not current_turn_task.done():
                        current_turn_task.cancel()
                    include_audio = bool(data.get("include_audio", msg_type == "student_audio"))
                    if msg_type == "student_audio":
                        raw_b64 = data.get("audio_base64", "")
                        audio_bytes = base64.b64decode(raw_b64) if raw_b64 else b""
                        user_text = await asyncio.get_running_loop().run_in_executor(
                            None, transcribe_audio_fallback, audio_bytes, session_language
                        )
                        if not user_text:
                            continue
                        await websocket.send(json.dumps({"type": "student_speech_transcribed", "text": user_text}))
                    else:
                        user_text = data.get("text", "").strip()
                    if user_text:
                        current_turn_task = asyncio.create_task(process_turn(user_text, include_audio))
            except Exception as me:
                print(f"⚠️ Message error: {me}")
    finally:
        if current_turn_task and not current_turn_task.done():
            current_turn_task.cancel()
        print(f"🌱 [APP DISCONNECTED] Client closed: {client_ip}")


async def main():
    import websockets
    lan_ip = get_lan_ip()
    host_name = socket.gethostname().lower()
    print("======================================================================")
    print("🌱 SafeSpeak Agent 2 — Companion App AI Server LIVE")
    print(f"   - Port:            ws://0.0.0.0:{COMPANION_WS_PORT}")
    print(f"   - Static Hostname: ws://{host_name}.local:{COMPANION_WS_PORT}")
    print(f"   - LAN Address:     ws://{lan_ip}:{COMPANION_WS_PORT}")
    print(f"   - Shared Model:    {MODEL} @ {OLLAMA_HOST} (threads={OLLAMA_NUM_THREADS})")
    print("======================================================================\n")
    async with websockets.serve(handle_client, "0.0.0.0", COMPANION_WS_PORT):
        await asyncio.Future()


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        print("\n🛑 SafeSpeak Companion Agent stopped.")
