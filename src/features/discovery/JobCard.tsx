import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { type Job } from '../../types/index.ts';

interface JobCardProps {
  job: Job;
  onSwipe: (direction: 'left' | 'right') => void;
  onViewDetails: () => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, onSwipe, onViewDetails }) => {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-150, 0, 150], [-25, 0, 25]);
  const opacity = useTransform(x, [-150, -100, 0, 100, 150], [0, 1, 1, 1, 0]);

  const handleDragEnd = (_: any, info: any) => {
    if (info.offset.x > 100) onSwipe('right');
    else if (info.offset.x < -100) onSwipe('left');
  };

  return (
    <motion.div
      style={{ x, rotate, opacity }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      className="absolute w-full max-w-sm bg-white rounded-2xl shadow-xl border border-slate-200 p-6 cursor-grab active:cursor-grabbing"
    >
      <div className="flex flex-col h-[400px] justify-between">
        <div>
          <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">New Opportunity</span>
          <h2 className="text-2xl font-bold text-slate-800 mt-1">{job.title}</h2>
          <p className="text-lg text-slate-600">{job.company}</p>
          
          <div className="flex flex-wrap gap-2 mt-4">
            {job.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full border border-slate-200">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <button 
          onClick={(e) => { e.stopPropagation(); onViewDetails(); }}
          className="w-full py-3 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors"
        >
          View Details
        </button>
      </div>
    </motion.div>
  );
};

export default JobCard;