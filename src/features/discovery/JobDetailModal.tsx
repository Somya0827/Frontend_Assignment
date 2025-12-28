import React from 'react';
import { type Job } from '../../types/index.ts';

interface ModalProps {
  job: Job;
  onClose: () => void;
  onApply: () => void;
}

const JobDetailModal: React.FC<ModalProps> = ({ job, onClose, onApply }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-2xl p-8 shadow-2xl animate-in slide-in-from-bottom duration-300">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">{job.title}</h2>
            <p className="text-slate-500">{job.company} • {job.location}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full">✕</button>
        </div>

        <div className="flex gap-3 mb-8">
          <div className="px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-lg">
            <p className="text-xs text-emerald-600 font-bold uppercase">Min CGPA</p>
            <p className="text-lg font-bold text-emerald-700">{job.eligibility.minCgpa}</p>
          </div>
          <div className="px-4 py-2 bg-amber-50 border border-amber-100 rounded-lg">
            <p className="text-xs text-amber-600 font-bold uppercase">Branches</p>
            <p className="text-lg font-bold text-amber-700">{job.eligibility.branches.join(', ')}</p>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="font-bold text-slate-800 mb-2">Job Description</h3>
          <p className="text-slate-600 leading-relaxed">{job.description}</p>
        </div>

        <button 
          onClick={onApply}
          className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95"
        >
          Confirm Interest & Apply
        </button>
      </div>
    </div>
  );
};

export default JobDetailModal;