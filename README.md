# Personal Customizable Study Platform

This project is an interactive web application that demonstrates and simulates a modular AI pipeline for generating educational videos. Users can input a topic, configure various parameters, and witness the process of AI-powered content creation, from script generation to media synthesis, all within the browser.

The application is built entirely on a client-side stack using React, TypeScript, and Tailwind CSS. It communicates directly with the Google Gemini API from the browser using a key provided by the user.

## ✨ Core Features

-   **Interactive Pipeline Explorer**: An intuitive UI to configure and launch an AI video generation workflow.
-   **Dynamic Script Generation**: Uses `gemini-2.5-flash` to generate a detailed video script, including title, summary, and scene-by-scene breakdown.
-   **Configurable Content**: Customize the video's topic, subject, language, visual style, target age, and duration.
-   **Text-to-Image Generation**: Utilizes `imagen-3.0-generate-002` to create images for each scene based on the script's visual descriptions.
-   **Text-to-Speech Narration**: Employs the browser's built-in Web Speech API (`speechSynthesis`) to generate audio for the narration.
-   **Video & Audio Preview**: Renders a slideshow of the generated images synchronized with the audio narration.
-   **User-Provided API Key**: Securely uses your own Google AI API key, stored only in your browser's local storage.

## 💻 Technology Stack

-   **Frontend**: React 19, TypeScript, Tailwind CSS
-   **AI Model API**: `@google/genai` SDK (used on the client-side)
    -   **Text Generation**: `gemini-2.5-flash`
    -   **Image Generation**: `imagen-3.0-generate-002`
-   **Text-to-Speech**: Browser Web Speech API (`speechSynthesis`)

## 🚀 Local Development Setup

This project is a client-side only application. You do not need to run a separate backend server.

### Prerequisites

-   A modern web browser like Chrome, Firefox, or Edge.
-   A valid Google Gemini API key. If you don't have one, you can get it from [Google AI Studio](https://aistudio.google.com/app/apikey).
-   A simple local web server to serve the static files is recommended for the best experience (e.g., VS Code "Live Server" extension or `npx serve`).

### Running the Application

1.  **Serve the Files:**
    -   Open the project's root directory.
    -   Start a local web server. For example, using the `serve` package:
        ```bash
        # Start serving the current directory
        npx serve
        ```
    -   Alternatively, you can open the `index.html` file directly in your browser, though using a local server is recommended.

2.  **Enter API Key:**
    -   Once the application loads in your browser (e.g., at `http://localhost:3000`), it will prompt you to enter your Google Gemini API key.
    -   Paste your key into the input field and save it. The key will be stored in your browser's local storage for future visits.

3.  **Start Creating:**
    -   With the API key set, you can now configure and generate educational content.

> **Security Note:** The API key is stored in your browser's local storage. While this is generally safe for your own use on your own machine, be mindful of browser security and extensions that might have access to local storage data. Never share your API keys publicly.

## 👤 Author

Designed and developed by **Abhigyan Joshi**."# personal-customizable-study-platform" 
"# personal-customizable-study-platform" 
