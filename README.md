# Smart Queue & Priority Appointment Booking System

Welcome to the Smart Queue System! This is a modern, production-level React SPA designed for an intelligent appointment booking flow with an advanced queue simulation system.

## Features

- **Authentication System:** Simulated login and signup working via localStorage.
- **Smart Booking Workflow:** 5-step stepper guiding users through to booking confirmation.
- **Dynamic Queue System:** Real-time queue positioning with intelligent estimated wait times. Priority bookings automatically move ahead.
- **Dashboards:** Manage active, upcoming, and past appointments comfortably. Cancel or upgrade priorities.
- **Responsive & SaaS UI:** Designed with fully custom Tailwind CSS utilities, offering a sophisticated interface inclusive of animations, glassmorphism, and dark/light modes.
- **Async API Simulation:** Mocked server responses handle network loading states flawlessly.

## Technology Stack

- **Framework:** React 18, Vite
- **Routing:** React Router v6
- **State Management:** React Context API (AuthContext, QueueContext, ThemeContext)
- **Styling:** Tailwind CSS, clsx, tailwind-merge
- **Icons:** Lucide React
- **Notifications:** React Hot Toast
- **Date Parsing:** date-fns

## How to Run Locally

1. Ensure you have Node.js installed.
2. Locate the project folder at `e:\web development\smart-queue`.
3. Open a terminal and run `npm install` to ensure all packages are available.
4. Execute `npm run dev` to start the local Vite development server.
5. Open your browser and navigate to the localhost path provided by Vite (e.g. `http://localhost:5173`).

## Usage instructions

1. Click "Get Started Free" to initiate signup.
2. Create an account utilizing your details.
3. Access the dashboard and click "Book Appointment" to start the booking workflow.
4. Experiment with different Urgent classifications like "Emergency" or "Priority" to observe how the dynamic queue engine handles priority jumps.
5. Watch the dashboard every minute to review queue progress updates!
