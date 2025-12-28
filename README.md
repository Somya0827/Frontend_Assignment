Project Overview
This focuses on the Student-facing Job Swipe + Apply flow, allowing students to efficiently discover jobs through a "Tinder-style" interface, view eligibility requirements, and track mocked ATS scores.

🏗️ Component Structure
The application follows a feature-based modular directory structure to ensure high scalability and clear separation of concerns.


src/features/discovery/: Contains the core swiping logic.

JobSwipeContainer.tsx: The parent "Smart Component" that manages the stack of jobs and navigation states.
JobCard.tsx: Handles gesture-based animations (swipe left/right) and job summary display.
JobDetailModal.tsx: A focused view for deep-diving into JD and eligibility badges.

src/features/apply/: Manages the post-swipe application experience.
ApplyConfirmation.tsx: Displays the mocked ATS score, matched keywords, and missing keywords to the user.

src/components/layout/: Reusable UI elements like the Header.tsx.

src/types/: Centralized TypeScript interfaces (e.g., Job, ATSResult) to ensure strict type safety across the application.

src/data/: Serves as a Mock API layer using static JSON to simulate backend responses.

🧠 State Management Choices
To maintain "clean structure over polish", I chose a Local State Management approach using React Hooks:

Component-Level State (useState): Used for tracking the current job index in the deck and modal visibility. This keeps the application lightweight and performant.

Conditional Rendering: Used to transition between the "Swipe Feed" and the "Application Success" states without the overhead of a complex router for this specific MVP slice.

Mock Logic: Since ML accuracy wasn't the goal, the ATS score and keyword matching are handled via a deterministic helper function that simulates server-side evaluation.


🎨 UX Tradeoffs
The following decisions were made to balance speed with the platform's goal of "improving fairness and auditability":

Detail-First Application: While a "Right Swipe" indicates interest, the application is not submitted until the student confirms within the Job Detail Modal. This prevents accidental applications and ensures students acknowledge the Eligibility Badges (CGPA/Branch).

Friction for Feedback: Instead of a simple "Success" message, I included the ATS score breakdown. This adds a small amount of friction but provides "Strong traceability" and "explainable decisions" for the student.

Tinder-style Navigation: Swiping was chosen over a traditional list to reduce cognitive load when a student is faced with "high-volume workflows" (thousands of jobs)