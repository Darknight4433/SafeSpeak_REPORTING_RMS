# SafeSpeak — AI-Powered Child Support, Rehabilitation & Reintegration Ecosystem

SafeSpeak is an end-to-end digital ecosystem designed to ensure every child feels heard, supported, and guided. It connects everyday emotional wellbeing, post-rehabilitation recovery routines, and interactive life-skill decision games with responsible human care.

---

## 🌟 The Three Intervention Pathways

1. **Pathway A — Everyday Emotional Support**:  
   For children who lack an emotionally available adult to listen consistently. Features a gentle, non-interrogative AI companion with voice & text dialogue, emotional check-ins, and reassuring reflection.
2. **Pathway B — Rehabilitation & Reintegration Support**:  
   Continuing care for children transitioning home after rehabilitation or treatment. Provides routine tracking, personal goal-setting, scheduled counselor video consultations, and confidential adult escalation without punitive profiling.
3. **Pathway C — Development & Interactive Learning**:  
   Branching decision-making scenario games (e.g., *"The Unexpected Argument"*, *"The Party Invitation — Healthy Boundaries"*, *"The Team Challenge"*), emotional regulation exercises (4-4-4 box breathing), and life skills.

---

## 📱 Mobile Application (Android / Kotlin)

The native mobile app is located in the [`android/`](./android) directory, built with modern Android architecture:
* **Language**: Kotlin 1.9
* **UI**: Jetpack Compose (Material 3)
* **Backend**: Firebase Realtime Database & Authentication (`google-services.json`)
* **Networking**: OkHttp WebSocket streaming to local Ollama AI server

### 5 Child Navigation Tabs
* **Home**: Daily greeting, wellbeing snapshot, routine progress, and upcoming counselor consultations.
* **Talk**: Conversational AI companion with voice mic and gentle text chat.
* **Feel**: Daily mood selector, 4-4-4 box breathing calming exercise, and personal reflection journal.
* **Play**: Interactive branching decision games with immediate growth insights and milestone badges.
* **My Day**: Daily routine checklists, recovery timeline milestones, and 1-tap confidential escalation.

---

## ⚡ Zero-Config Code-Based Pairing

SafeSpeak pairs the mobile app with the laptop's local AI model (Ollama Llama 3.2 3B) automatically without manually configuring IP addresses:

1. **Laptop starts SafeSpeak AI server**:
   Terminal displays a temporary, 5-minute randomly generated pairing code:
   ```
   ======================================================================
   SafeSpeak Local AI
   Model: llama3.2:3b
   ● AI ONLINE
   ----------------------------------------------------------------------
   PAIRING CODE:
     >>>  K7M4-X9P2  <<<
   Enter this code in your SafeSpeak Android app
   Session: Active (Expires in 5 minutes)
   ======================================================================
   ```
2. **Android App (or Web App)** enters the code `K7M4-X9P2`.
3. **Firebase RTDB** (`/pairingSessions/{CODE}`) verifies the session and securely returns connection details.
4. **App connects directly** to the laptop's WebSocket over Wi-Fi / Hotspot: **"Connected — SafeSpeak AI Ready"**!

---

## 🏛️ Ecosystem Workspaces

* **🧒 Child App (`/app`)**: Responsive 5-tab child experience with offline resilience and calming theme.
* **🧑‍⚕️ Counselor Care Portal (`/counselor`)**: Manage assigned children, reviewed adherence rates, clinical observations, and encrypted video consultation rooms.
* **⚖️ Authorised Case Management Portal (`/case-portal`)**: Role-restricted oversight for juvenile justice liaisons and caseworkers to verify rehabilitation milestones and court review dates without compromising private chats.
* **📞 SafeSpeak Voice Booth (`/report`)**: Voice-guided reporting booth with live speech transcription and safeguarding analysis.
* **⚙️ Administrator System (`/admin`)**: System administration, role assignments, audit logs, and security controls.

---

## 🚀 Getting Started

### 1. Run the Web & Mobile Ecosystem
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### 2. Run the Local AI Voice Server (Laptop)
```bash
# Launch master AI server with pairing code generator
START-AI-SERVER.bat
# Or via Python directly:
python scripts/start_phone_booth_server.py
```

### 3. Build the Android APK
1. Open **Android Studio** and choose **Open** on the [`android/`](./android) directory.
2. Select **Build** ➔ **Build Bundle(s) / APK(s)** ➔ **Build APK(s)**.
3. Transfer `app-debug.apk` to your Android device or plug in your phone via USB and click **Run (▶)**.

---

## 🔒 Security & Privacy Principles
* **Separation of Concerns**: AI conversation data is never automatically dumped into judicial case records.
* **Role-Based Access**: Case officers can only view legally assigned cases; unrestricted browsing is prohibited.
* **Temporary Pairing Metadata**: Pairing codes expire after 5 minutes and store no child identity or conversation content.
* **Child Safeguarding**: Includes 1-tap confidential adult help routing and direct helpline connection (1098).
