# Night Surveillance Dashboard

This is a Next.js frontend application built in Firebase Studio. It serves as a user interface for the "Night Surveillance" FastAPI backend, allowing users to upload images for person and face recognition, and view the results.

## Project Overview

The app provides a modern, responsive dashboard to interact with an AI backend. Key features include:

-   **Backend Health Check**: Verifies and displays the status of the backend API on load.
-   **Image Upload**: Allows users to select or drag-and-drop an image for analysis.
-   **Inference and Results**: Sends the image to the backend and displays the returned analysis, including bounding boxes overlaid on the image to identify faces.
-   **Intruder Highlighting**: Clearly marks detected individuals as "Intruders" based on the backend's logic, using distinct colors.
-   **Analysis History**: Keeps a session-based log of recent analyses for quick review.
-   **Light/Dark Mode**: Features a theme toggle to switch between light and dark modes, with the user's preference saved locally.

## Technical Stack

-   **Framework**: Next.js (React)
-   **Language**: TypeScript
-   **Styling**: Tailwind CSS with ShadCN UI components
-   **State Management**: React Hooks and Context API

## Backend API Configuration

The application is configured to communicate with a deployed FastAPI backend. The base URL for this backend can be configured in `src/lib/api.ts`.

```typescript
// src/lib/api.ts
export const BACKEND_BASE_URL = "https://vanshtyagi1-night-surveillance-backend.hf.space";
```

## Getting Started

### Running Locally

To run the development server:

```bash
npm run dev
```

This will start the Next.js app, typically on `http://localhost:9002`.

### Building for Production

To create a production-ready build:

```bash
npm run build
```

The output will be in the `.next` directory.

### Deploying to Firebase Hosting

This project is structured for easy deployment to Firebase Hosting. If you have the Firebase CLI configured, you can deploy using standard Firebase commands.
