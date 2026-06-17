# 🧠 Smart Flashcard & Quiz Generator (Powered by Gemini AI)

एक modern, offline-first Smart Flashcard application जो **React (Vite), TypeScript, Express.js (Node.js)**, और **Gemini 3.5-Flash API** का उपयोग करके automatic, high-quality, study cards generate करती है। इसमें custom transition animations, categories grouping, aur complete local management (CRUD) integration है।

---

## 🎨 Key Features

*   **Gemini AI Generation**: Topic name, study level (Easy/Medium/Hard) aur card counts dalne par model instant factual questions & multi-line explanations tayyar karta hai.
*   **Aesthetic UI & Motion**: Custom card-flipping (3D) interactive gestures, sliding exit-enter stages aur state rotations based on **Framer Motion / Motion React**.
*   **Complete Deck Management**: Custom Category-wise filtering, search functionality, manually creation of cards aur secure active-editing support.
*   **Zero-Leaking Git Configuration**: Private keys control automatically managed through `.gitignore`.

---

## 📁 Files to Upload on GitHub

GitHub par clean repository rakhne ke liye sirf essential code, layouts, and configurations files share ki jani chahiye. Temporary folders aur individual secret values ko upload **nahi** kiya jana chahiye (Ye already `.gitignore` ke through configured hai).

### Highly Recommended Files to Upload (These will go to GitHub):
1.  `src/` (All components like `CardQuiz.tsx`, `CardManager.tsx`, `AIGenerator.tsx`, State store `store.ts` and style entries)
2.  `server.ts` (Express server configuration with safe background Gemini API requests integration)
3.  `package.json` & `package-lock.json` (Required packages lists & lock control)
4.  `tsconfig.json` & `vite.config.ts` (Build compilers rules)
5.  `index.html` & `metadata.json`
6.  `.gitignore` (Ye sabse important hai, taaki static bundle and secrets folders open me push na hon)
7.  `.env.example` (Placeholder configurations keys layout)
8.  `README.md` (Project guide)

---

## 🚀 Local Installation & Set Up

Project ko apne design control computer ya setup pc par start karne ke liye:

1. **Clone/Download the Repository**:
   ```bash
   git clone <YOUR_GITHUB_REPOSITORY_URL>
   cd <REPOSITORY_NAME>
   ```

2. **Install all packages dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Secrets**:
   Ek temporary `.env` file root folder me banayein aur usme API key add karein (ye secure hai aur `.gitignore` specifies ke mutabik local system me rahegi, GitHub par upload nahi hogi):
   ```env
   GEMINI_API_KEY="YOUR_ACTUAL_GEMINI_API_KEY_HERE"
   ```

4. **Launch Development server**:
   ```bash
   npm run dev
   ```
   Aapka system automatic default port `3000` par run ho jayega: `http://localhost:3000`.

---

## 📱 How to Run this App on your Android Phone

Aap is full-stack React-Express Application ko directly apne mobile par run kar sakte hain:

### Method 1: Local Wi-Fi Network Sharing (Sabse Aasan aur Instant Tarika) ⚡
Aapka build server automatically external connections ko accept karne ke liye **`0.0.0.0`** par bind hai, isliye aap apne local computer ka network route share kar sakte hain:

1. **Check connection status**: Ensure karein ki aapka **Computer** aur aapka **Android Phone** dono **ek hi Wi-Fi network** se connected hon.
2. **PC ka Local IP address find karein**:
   * **Windows**: Open Command Prompt (`cmd`) and type: `ipconfig` (Look for standard `IPv4 Address`, e.g., `192.168.1.15`).
   * **Mac/Linux**: Open Terminal and type: `ifconfig` or `ip route` (Look for standard inet address, e.g., `192.168.1.15`).
3. **Android Phone par Open karein**:
   Apne Android phone me Google Chrome ya koi bhi major web browser open karein aur PC key IP address ke sath Port `3000` enter karein:
   ```text
   http://192.168.1.15:3000
   ```
   💥 Boom! Mobile frame fully aligned fully responsive style me run karna suru ho jayega!

---

### Method 2: Live Cloud Hosting (Everywhere Access) 🌐
Kyuki ye application complete high-level Express server back-end client par built hai, aap ise free control application host platforms par deploy kar sakte hain:
1. Apni secure repository GitHub par push karein.
2. **Render.com**, **Railway.app**, ya **Fly.io** jaisi services par new server build launch karein.
3. Secret panel configuration me variable add karein: `GEMINI_API_KEY`.
4. Deploy complete hone par aapko ek safe open link (Web URL) milega (jaise `https://my-quiz-app.render.com`). Is URL ko aap apne phone ke browser me kahi se bhi touch karke active usage me le sakte hain.
5. **PWA Convenience**: Chrome/Edge toolbar me jake "Add to Home Screen" par select karke isko ek solid active installed native shortcut icon list me fit kar sakte hain!

---

### Method 3: Convert it into a Native Android App (.APK) using Capacitor 📦
Web code ko local Android SDK bundle APK file me compile aur transform karne ke liye **Capacitor** engine standard use kiya jata hai:

1. **Install Capacitor runtime libraries**:
   ```bash
   npm install @capacitor/core @capacitor/cli
   ```
2. **Initialize Capacitor settings**:
   ```bash
   npx cap init "Smart Quiz Maker" "com.quiz.smartgemini" --web-dir=dist
   ```
3. **Production dist build bundle generate karein**:
   ```bash
   npm run build
   ```
4. **Android native integrations deploy karein**:
   ```bash
   npm install @capacitor/android
   npx cap add android
   ```
5. **Sync all layouts components resources to native folders**:
   ```bash
   npx cap sync
   ```
6. **Android Studio run & build package generation**:
   ```bash
   npx cap open android
   ```
   Ye auto command pure source material files ko real Android Java wrapper directory me convert kar dega aur safe binary build generate karke customized device testing or APK debug production copy ready ho jayegi!

---

### Method 4: Running with Native Expo on Android (Native Android App) 📱🚀

This project now includes native support for **Expo (SDK 52)** and **React Native** which allows you to compile, test, and run the app directly on your physical Android device or emulator!

#### Prerequisite Steps:
1. Make sure you have **Node.js LTS**, **Java Development Kit (JDK 17)**, and **Android Studio / Android SDK** installed on your workstation.
2. Enable **USB Debugging** on your physical Android phone (Go to Settings > About Phone > Tap "Build Number" 7 times, then go to Developer Options > Enable "USB Debugging").
3. Connect your Android phone to your PC via a USB cable.

#### Execution Guide:

1. **Setup Env Endpoint**:
   Creating real Gemini API cards on your phone requires reaching your PC's running Express backend. When booting Expo, configure your PC's Wi-Fi network IP:
   ```bash
   # On macOS/Linux:
   export EXPO_PUBLIC_API_URL="http://<YOUR_PC_LOCAL_IP>:3000"
   # On Windows (cmd):
   set EXPO_PUBLIC_API_URL=http://<YOUR_PC_LOCAL_IP>:3000
   ```

2. **Start the Express API Backend**:
   This runs the background proxy service that processes Gemini 3.5-Flash card generation requests:
   ```bash
   npm run dev
   ```

3. **Install Local Dependencies**:
   Ensure all native bundlers and libraries are ready on your workstation:
   ```bash
   npm install
   ```

4. **Run on Android Device**:
   To boot Metro Bundler and launch the real native debugging APK directly onto your connected Android phone, execute:
   ```bash
   npx expo run:android
   ```
   *Alternatively, you can run:*
   ```bash
   npm run android
   ```

5. **Hot Reloading**:
   Any changes you make to components in `/src` will automatically trigger super-fast hot-rebuild state synchronization on your real Android phone!

