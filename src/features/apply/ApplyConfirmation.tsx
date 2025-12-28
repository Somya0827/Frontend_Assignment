import React from 'react';
import { type ATSResult } from '../../types/index';

interface ApplyProps {
  atsResult: ATSResult;
  onBack: () => void;
}

const ApplyConfirmation: React.FC<ApplyProps> = ({ atsResult, onBack }) => {
  return (
    <div className="flex flex-col items-center text-center p-6 bg-white rounded-3xl border border-slate-200 shadow-sm">
      <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
        <span className="text-4xl text-emerald-600">✓</span>
      </div>
      <h2 className="text-2xl font-bold text-slate-900">Application Submitted!</h2>
      <p className="text-slate-500 mb-8">Your profile has been shared with the recruiter.</p>

      <div className="w-full bg-slate-50 rounded-2xl p-6 border border-slate-100 mb-6">
        <div className="flex items-center justify-between mb-4">
          <span className="font-bold text-slate-700">Mock ATS Score</span>
          <span className={`text-2xl font-black ${atsResult.score > 70 ? 'text-emerald-600' : 'text-amber-500'}`}>
            {atsResult.score}%
          </span>
        </div>
        
        <div className="text-left">
          <p className="text-xs font-bold text-slate-400 uppercase mb-2">Missing Keywords</p>
          <div className="flex flex-wrap gap-2">
            {atsResult.missingKeywords.map(word => (
              <span key={word} className="px-2 py-1 bg-red-50 text-red-600 text-xs rounded font-medium border border-red-100">
                + {word}
              </span>
            ))}
          </div>
        </div>
      </div>

      <button onClick={onBack} className="text-blue-600 font-medium hover:underline">
        Back to Discover
      </button>
    </div>
  );
};

export default ApplyConfirmation;