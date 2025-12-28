import {type Job} from '../types/index'
export const MOCK_JOBS: Job[] = [
  {
    id: "1",
    title: "Software Engineer Intern",
    company: "Google",
    location: "Bangalore",
    tags: ["React", "TypeScript", "Node.js"],
    description: "Work on world-class scalable products...",
    eligibility: { minCgpa: 8.0, branches: ["CSE", "IT"] }
  },
  {
    id: "2",
    title: "Frontend Developer",
    company: "Stripe",
    location: "Remote",
    tags: ["Tailwind", "Next.js", "Framer Motion"],
    description: "Building the future of global payments...",
    eligibility: { minCgpa: 7.5, branches: ["Any"] }
  },
  {
    id: "3",
    title: "Mobile App Developer",
    company: "Zomato",
    location: "Gurgaon",
    tags: ["Flutter", "Dart", "Firebase"],
    description: "Design and build advanced applications for the Android and iOS platforms to feed India.",
    eligibility: { minCgpa: 7.0, branches: ["CSE", "IT", "ECE"] }
  },
  {
    id: "4",
    title: "Backend Engineer",
    company: "Amazon",
    location: "Hyderabad",
    tags: ["Java", "AWS", "Spring Boot"],
    description: "Architect and implement distributed systems that power the world's largest e-commerce platform.",
    eligibility: {minCgpa: 8.5, branches: ["CSE"] }
  }
];