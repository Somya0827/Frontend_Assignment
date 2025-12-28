import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { MOCK_JOBS } from '../../data/jobs';
import {type Job, type ATSResult } from '../../types/index';
import JobCard from './JobCard';
import JobDetailModal from './JobDetailModal';
import ApplyConfirmation from '../apply/ApplyConfirmation';

const JobSwipeContainer: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isApplying, setIsApplying] = useState(false);
  const [atsResult, setAtsResult] = useState<ATSResult | null>(null);

  const currentJob = MOCK_JOBS[currentIndex];

  const handleSwipe = (direction: 'left' | 'right') => {
    // If swiped right (interested), we open the detail view automatically
    // to complete the "Apply Flow" requirement [cite: 47, 57]
    if (direction === 'right') {
      setSelectedJob(currentJob);
    } else {
      moveToNext();
    }
  };

  const moveToNext = () => {
    setCurrentIndex((prev) => prev + 1);
    setSelectedJob(null);
    setIsApplying(false);
    setAtsResult(null);
  };

  const handleApply = () => {
    // Mocking the ATS scoring logic [cite: 48, 62]
    const mockResult: ATSResult = {
      score: Math.floor(Math.random() * 40) + 60, // Scores between 60-100
      matchedKeywords: ["React", "TypeScript"],
      missingKeywords: ["Docker", "AWS", "GraphQL"]
    };
    
    setAtsResult(mockResult);
    setIsApplying(true);
  };

  // 1. Show Application Success State [cite: 61, 62]
  if (isApplying && atsResult) {
    return <ApplyConfirmation atsResult={atsResult} onBack={moveToNext} />;
  }

  // 2. Empty State when all jobs are swiped
  if (currentIndex >= MOCK_JOBS.length) {
    return (
      <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
        <p className="text-slate-500 font-medium">No more jobs for now!</p>
        <button onClick={() => setCurrentIndex(0)} className="text-blue-600 mt-2">Restart Feed</button>
      </div>
    );
  }

  return (
    <div className="relative w-full flex flex-col items-center">
      {/* Job Card Stack [cite: 55] */}
      <div className="relative w-full h-[450px]">
        <AnimatePresence>
          <JobCard 
            key={currentJob.id}
            job={currentJob} 
            onSwipe={handleSwipe}
            onViewDetails={() => setSelectedJob(currentJob)}
          />
        </AnimatePresence>
      </div>

      {/* Swipe Legend */}
      <div className="flex gap-12 mt-8">
        <div className="flex flex-col items-center">
          <div onClick={() => handleSwipe('left')} className="w-12 h-12 rounded-full border-2 border-red-200 flex items-center justify-center text-red-500">✕</div>
          <span className="text-[10px] uppercase font-bold text-slate-400 mt-2">Skip</span>
        </div>
        <div className="flex flex-col items-center">
          <div onClick={() => handleSwipe('right')} className="w-12 h-12 rounded-full border-2 border-emerald-200 flex items-center justify-center text-emerald-500">♥</div>
          <span className="text-[10px] uppercase font-bold text-slate-400 mt-2">Apply</span>
        </div>
      </div>

      {/* Detail Modal [cite: 58] */}
      {selectedJob && !isApplying && (
        <JobDetailModal 
          job={selectedJob} 
          onClose={() => setSelectedJob(null)}
          onApply={handleApply}
        />
      )}
    </div>
  );
};

export default JobSwipeContainer;