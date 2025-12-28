Frontend Assignment - Somya Shukla
This document outlines the architecture, logic, and design decisions for the Student-facing Job Swipe + Apply flow. This frontend focuses on high-volume job discovery using a mobile-first "Tinder-style" interface while ensuring students meet specific eligibility criteria before applying.

Component Structure
The application follows a feature-based modular directory structure to ensure high scalability and a clear separation of concerns.

src/features/discovery/: Contains the core swiping and job exploration logic.

JobSwipeContainer.tsx: The "Smart Component" that manages the job stack and navigation states.

JobCard.tsx: Handles gesture-based animations (swipe left/right) and job summary displays.

JobDetailModal.tsx: Provides a focused view for Job Descriptions (JD) and eligibility badges.

src/features/apply/: Manages the post-swipe application experience.

ApplyConfirmation.tsx: Displays the simulated ATS score, matched keywords, and missing keywords to the student.

src/components/layout/: Contains reusable UI elements like Header.tsx.

src/types/: Centralized TypeScript interfaces (e.g., Job, ATSResult) to ensure strict type safety.

src/data/: Functions as a Mock API layer using static data to simulate server responses.

State Management Choices
To prioritize a "clean structure over polish," the application utilizes React Hooks for local state management rather than complex external libraries.

Component-Level State (useState): Used to track the current job index in the deck and manage modal visibility to keep the app lightweight.

Conditional Rendering: Handles transitions between the "Swipe Feed" and the "Application Success" states, avoiding the overhead of a full routing library for this MVP.

Mock Logic: ATS scores and keyword matching are handled via deterministic helper functions that simulate server-side evaluation for the user.

UX Tradeoffs
The frontend design balances rapid interaction with the core goals of fairness and decision transparency.

Detail-First Application: Although a "Right Swipe" indicates interest, the application is only submitted once the student confirms within the Job Detail Modal. This prevents accidental submissions and ensures students acknowledge eligibility requirements (like CGPA or Branch).

Friction for Feedback: Instead of a simple "Success" message, the UI presents an ATS score breakdown. This adds slight friction but provides "strong traceability" and explainable feedback for the student.

Tinder-style Navigation: Swiping was chosen over traditional lists to reduce cognitive load during high-volume job discovery workflows.
