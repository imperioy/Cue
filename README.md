# 🎬 Cue

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Electron](https://img.shields.io/badge/Electron-Desktop-47848F?style=for-the-badge&logo=electron&logoColor=white)
![Capacitor](https://img.shields.io/badge/Capacitor-Android-119EFF?style=for-the-badge&logo=capacitor&logoColor=white)
![TMDB API](https://img.shields.io/badge/TMDB-API-01B4E4?style=for-the-badge&logo=themoviedatabase&logoColor=white)

**Cue** is a personal, cross-platform tracker built to organize and manage all of your **movies and TV series**—whether watched, currently watching, or on your watchlist—across the web, Windows desktop, and Android, without relying on cloud accounts or external servers.

🌐 **Live Web App:** [https://cue-lake-xi.vercel.app](https://cue-lake-xi.vercel.app)

---

## ✨ Key Features

- **🔎 Integrated TMDB API Search**:
  - Look up movies and TV shows online in real time with high-resolution posters (`HTTPS`), release year, and automatic category/genre mapping.
  - Queries dynamically follow the active application language (`es-ES`, `en-US`, `fr-FR`, `pt-PT`, `de-DE`, `it-IT`).
  - Personal ratings are never auto-filled from TMDB—you are always in control of your own scores.

- **🎥 Dedicated Workflows for Movies & TV Series**:
  - **Movies**: track titles as **Watched** or **Watchlist**.
  - **TV Series**: track shows as **Watching** (with current season and episode progress displayed right on the card, e.g., `T1:E1`), **Watched**, or **Watchlist**, along with quick actions to start watching or mark a show as completed.

- **⭐ Flexible Rating System for TV Series**:
  - Choose between **Entire Series** ratings (an overall 0–10 score with decimals and personal review) or **By Seasons**, breaking down individual ratings and notes for each season with an automatically calculated average score.

- **💾 Local-First Storage & Portable JSON Backups**:
  - All data is stored privately and locally on your device (`localStorage` under the `Cue-data` key).
  - **`.json` export and import** (`Cue-backup-YYYY-MM-DD.json`) optimized for seamless collection transfers between PC, web browsers, and the Android app (WebView).

- **🌍 Modern, Responsive & Multilingual Interface**:
  - Cinematic color palette with **light and dark mode** support.
  - Fully localized into **6 languages**: **Spanish, English, French, Portuguese, German, and Italian**.
  - **Dynamic Category Translation**: standard and TMDB genres are automatically translated across cards, searches, statistics, and modal selectors without mutating the underlying stored value, while keeping custom user categories untouched.

---

## 🛠️ Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **[Next.js](https://nextjs.org/)** | React framework configured with static export (`output: 'export'`) |
| **[TypeScript](https://www.typescriptlang.org/)** | Strict type safety across components, context, and localization |
| **[Tailwind CSS](https://tailwindcss.com/)** | Responsive styling with built-in light and dark themes |
| **[Lucide React](https://lucide.dev/)** | Clean, modern cinema and TV iconography |
| **[Electron](https://www.electronjs.org/)** | Native Windows desktop packaging (`.exe`) |
| **[Capacitor](https://capacitorjs.com/)** | Native Android mobile packaging (`.apk`) |
| **[TMDB API](https://www.themoviedb.org/documentation/api)** | Online catalog for movies, TV shows, posters, and genres |

---

## 🚀 Local Setup & Development

### 1. Clone and install dependencies

```bash
git clone <repository-url>
cd Cue
npm install
```

### 2. Configure the TMDB API

Create a `.env.local` file in the project root and add your [TMDB](https://www.themoviedb.org/settings/api) API key or read access token:

```env
NEXT_PUBLIC_TMDB_API_KEY=your_tmdb_api_key_or_token
```

> **Note:** Both the TMDB v3 API Key and the Read Access Token (Bearer) are supported.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Cross-Platform Builds

Because Next.js is configured for static export (`output: 'export'`), generate the `out/` directory before packaging for desktop or mobile:

```bash
npm run build
```

### 🖥️ Windows (Electron `.exe`)

To preview the app in an Electron desktop window (after running `npm run build`):

```bash
npm run electron
```

To build the Windows installer executable (`.exe`) inside the `dist/` directory:

```bash
npm run build
npm run build:exe
```

### 📱 Android (Capacitor `.apk`)

1. Build the static bundle and sync the web assets with the native Android project:

```bash
npm run build
npx cap sync android
```

2. Build the APK via Gradle from the command line or open the project in Android Studio:

- **Option A — Using Gradle (Debug APK):**

```bash
cd android
./gradlew assembleDebug
```

The generated APK will be located at `android/app/build/outputs/apk/debug/app-debug.apk`.

- **Option B — Using Android Studio:**

```bash
npx cap open android
```

In Android Studio, go to **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
