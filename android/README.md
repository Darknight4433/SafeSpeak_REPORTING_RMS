# SafeSpeak Android Application (Kotlin + Jetpack Compose)

This is the native Android mobile application for **SafeSpeak — AI-Powered Child Support, Rehabilitation & Reintegration Ecosystem**.

## Package Details
- **Package Name**: `org.safespeak.app`
- **Application Name**: SafeSpeak Android
- **Language**: Kotlin 1.9
- **UI Framework**: Jetpack Compose (Material 3)
- **Minimum SDK**: 24 (Android 7.0+)
- **Target SDK**: 34 (Android 14)

## Architecture & Features
1. **Zero-Config Code-Based Pairing**:
   - Matches the laptop's live AI server session via Firebase Realtime Database (`/pairingSessions/{CODE}`).
   - The user inputs the temporary 8-character pairing code (e.g. `K7M4-X9P2`) displayed in the laptop terminal.
   - Once verified, the Android app connects directly over Wi-Fi/Hotspot WebSocket to the laptop's local Ollama Llama 3.2 3B instance.
2. **5 Child-Facing Core Navigation Tabs**:
   - `Home`: Daily morning/afternoon greeting, emotional quick check-in, upcoming counselor video consultation reminder, urgent helpline link (1098).
   - `Talk`: Conversational AI companion (voice STT/TTS and gentle text chat) that listens without judgment.
   - `Feel`: Emotional wellbeing check-in, 4-4-4 box breathing animation for de-escalation, and daily reflection diary.
   - `Play`: Interactive branching decision games ("The Unexpected Argument", "The Party Invitation - Saying No", "The Team Challenge").
   - `My Day`: Structured daily routines, rehabilitation milestone progress tracker, scheduled video appointments, and confidential help request.

## How to Build & Run
1. Open Android Studio (Ladybug or newer).
2. Choose **Open an Existing Project** and select the `android` folder.
3. Replace `app/google-services.json` with the file downloaded from your Firebase Console.
4. Click **Run** on any connected Android device or emulator.
