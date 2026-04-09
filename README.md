# Interactive Wall Calendar Component

A polished, fully responsive, interactive React calendar component built with Next.js, tailored to a stunning wall-calendar aesthetic.

## Features Built
- **Aesthetic First**: Beautiful, desktop-class split layout resembling a real wall calendar with an integrated hero image and "wave" graphical accent.
- **Two-Point Selection Model**: Multi-select implementation allowing users to select exactly 2 specific dates simultaneously with a transparent selector styling to let the UI breathe.
- **Local Storage Memo Engine**: Month-bound notes section. Write a note, change the month, and when you navigate back, your notes are retrieved from local storage instantly. 
- **Micro-animations**: A clean 3D-CSS "page flip" animation triggers to enhance the interaction whenever a user shifts the month or year forwards/backwards.
- **Flawless Responsiveness**: Layout smoothly collapses from a beautiful side-by-side desk view to a vertically stacked mobile interface.

## Tech Stack & Choices
- **Next.js (App Router)** & **React**: Chosen for robust performance, structured routing, and component reusability. 
- **Vanilla CSS Modules**: Exclusively used to showcase fundamental styling capabilities (flexbox, grid logic, animations, SVG overlays) without reliance on external utility frameworks like Tailwind. 
- **date-fns**: Utilized for lightweight, highly reliable calendar grid calculations.
- **lucide-react**: Used for standard clean SVG navigation iconography.

## How to Run Locally

1. Ensure you have Node.js installed.
2. Clone this repository down to your local machine.
3. Run the following command to securely install dependencies:
   ```bash
   npm install
   ```
4. Start the local development server:
   ```bash
   npm run dev
   ```
5. Open your browser to `http://localhost:3000` to interact with the calendar!
