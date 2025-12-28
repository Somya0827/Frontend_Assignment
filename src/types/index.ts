export type ApplicationState = 'CREATED' | 'ELIGIBLE' | 'APPLIED' | 'REJECTED'; // [cite: 102]

export interface Job { 
  id: string;
  title: string;
  company: string;
  location: string;
  tags: string[];
  description: string;
  eligibility: {
    minCgpa: number; // [cite: 94]
    branches: string[]; // [cite: 95]
  };
}

export interface ATSResult { 
  score: number; // [cite: 108]
  matchedKeywords: string[]; // [cite: 110]
  missingKeywords: string[]; // [cite: 233]
}