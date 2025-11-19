# **App Name**: NightWatch Dashboard

## Core Features:

- Backend Health Check: Periodically check the backend status and display it to the user with retry options.
- Image Upload and Preview: Allow users to upload images (drag & drop, button) and display a preview.
- Inference Request: Send uploaded images to the FastAPI backend for person and face recognition.
- Result Display: Display inference results, including bounding boxes, identity, confidence, and intruder status.
- Intruder Highlighting: Highlight intruders with red bounding boxes and 'Yes' badges.
- Analysis History: Maintain a client-side history of recent analyses with summary data; implement functionality to re-populate results based on the selected data
- Theme Toggle: Allow users to switch between light and dark themes and persist their choice in local storage.

## Style Guidelines:

- Primary color: Dark blue (#1A237E) for a security monitoring feel.
- Background color: Very dark gray (#121212) to reduce eye strain in dark environments.
- Accent color: Teal (#00ACC1) for interactive elements and highlighting important information.
- Body font: 'Inter' sans-serif for clean, readable text.
- Headline font: 'Space Grotesk' sans-serif for titles and section headings.
- Use simple, consistent icons to represent status, actions, and data.
- Mobile-first, responsive layout with a clear separation of status/controls, results, and history panels.
- Subtle animations for loading states and transitions to provide visual feedback.