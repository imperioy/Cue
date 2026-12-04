# 🎬 Cue

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Electron](https://img.shields.io/badge/Electron-Desktop-47848F?style=for-the-badge&logo=electron&logoColor=white)
![Capacitor](https://img.shields.io/badge/Capacitor-Android-119EFF?style=for-the-badge&logo=capacitor&logoColor=white)
![TMDB API](https://img.shields.io/badge/TMDB-API-01B4E4?style=for-the-badge&logo=themoviedatabase&logoColor=white)

**Cue** es un gestor personal y multiplataforma diseñado para organizar y hacer seguimiento de todas tus **películas y series** —ya estén vistas, en curso o en tu lista de pendientes ("Quiero Ver")— desde la web, escritorio Windows o dispositivo Android, sin depender de cuentas en la nube ni servidores externos.

---

## ✨ Características principales

- **🔎 Búsqueda integrada con la API de TMDB**:
  - Consulta películas y series online al instante obteniendo pósters en alta calidad (`HTTPS`), año de estreno y asignación automática de categoría/género.
  - Peticiones sincronizadas con el idioma activo de la aplicación (`es-ES`, `en-US`, `fr-FR`, `pt-PT`, `de-DE`, `it-IT`).
  - La valoración personal nunca se autorrellena desde TMDB: tú decides cada nota.

- **🎥 Seguimiento diferenciado para Películas y Series**:
  - **Películas**: estados **Vista** y **Quiero Ver**.
  - **Series**: estados **Viendo** (con control de temporada y episodio actual mostrado en tarjeta, ej. `T1:E1`), **Vista** y **Quiero Ver**, además de acciones rápidas para empezar a ver o marcar como completada.

- **⭐ Sistema de valoración flexible para Series**:
  - Elige entre valoración **Serie entera** (nota global del 0 al 10 con decimales y crítica general) o **Por temporadas**, desglosando nota y comentarios independientes para cada temporada con cálculo automático de la nota media.

- **💾 Almacenamiento *Local-First* y copias de seguridad portables**:
  - Todos tus datos se guardan de forma privada y local en tu dispositivo (`localStorage` bajo la clave `Cue-data`).
  - **Exportación e importación en `.json`** (`Cue-backup-YYYY-MM-DD.json`) optimizada para transferir fácilmente tu colección entre PC, navegador web y la app Android (WebView).

- **🌍 Interfaz moderna, adaptable y multilingüe**:
  - Paleta cinematográfica en **modo claro y modo oscuro**.
  - Traducida íntegramente a **6 idiomas**: **Español, Inglés, Francés, Portugués, Alemán e Italiano**.
  - **Traducción dinámica de categorías**: los géneros estándar y de TMDB se traducen automáticamente en tarjetas, búsquedas, estadísticas y selectores del modal sin alterar el dato original almacenado, manteniendo intactas tus categorías personalizadas.

---

## 🛠️ Stack tecnológico

| Tecnología | Uso |
| :--- | :--- |
| **[Next.js](https://nextjs.org/)** | Framework React con exportación estática (`output: 'export'`) |
| **[TypeScript](https://www.typescriptlang.org/)** | Tipado estricto en componentes, contexto y traducciones |
| **[Tailwind CSS](https://tailwindcss.com/)** | Estilado responsive con soporte nativo para modo claro y oscuro |
| **[Lucide React](https://lucide.dev/)** | Iconografía audiovisual moderna |
| **[Electron](https://www.electronjs.org/)** | Empaquetado nativo para escritorio Windows (`.exe`) |
| **[Capacitor](https://capacitorjs.com/)** | Empaquetado nativo para dispositivos móviles Android (`.apk`) |
| **[TMDB API](https://www.themoviedb.org/documentation/api)** | Catálogo online de películas, series, pósters y géneros |

---

## 🚀 Instalación y uso en local

### 1. Clonar e instalar dependencias

```bash
git clone <url-del-repositorio>
cd Cue
npm install
```

### 2. Configurar la API de TMDB

Crea un archivo `.env.local` en la raíz del proyecto y añade tu clave o token de lectura de [TMDB](https://www.themoviedb.org/settings/api):

```env
NEXT_PUBLIC_TMDB_API_KEY=tu_api_key_o_token_de_tmdb
```

> **Nota:** La aplicación admite tanto la API Key v3 como el Read Access Token (Bearer) de TMDB.

### 3. Ejecutar en modo desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 📦 Compilación multiplataforma

Dado que Next.js está configurado con exportación estática (`output: 'export'`), primero debes generar la carpeta `out/` antes de empaquetar para escritorio o móvil:

```bash
npm run build
```

### 🖥️ Windows (Electron `.exe`)

Para probar la aplicación en una ventana de escritorio Electron (tras ejecutar `npm run build`):

```bash
npm run electron
```

Para generar el instalador ejecutable de Windows (`.exe`) en la carpeta `dist/`:

```bash
npm run build
npm run build:exe
```

### 📱 Android (Capacitor `.apk`)

1. Genera el build estático y sincroniza los archivos web con el proyecto nativo Android:

```bash
npm run build
npx cap sync android
```

2. Genera el APK desde la línea de comandos con Gradle o ábrelo en Android Studio:

- **Opción A — Con Gradle (APK de depuración):**

```bash
cd android
./gradlew assembleDebug
```

El archivo generado se ubicará en `android/app/build/outputs/apk/debug/app-debug.apk`.

- **Opción B — Con Android Studio:**

```bash
npx cap open android
```

Desde Android Studio selecciona **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
