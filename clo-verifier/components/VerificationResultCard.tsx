
import React from 'react';
import { Badge } from './Badge';

interface VerificationResultCardProps {
  cloText: string;
  bloomLevel: { code: string; name: string };
  isAligned: boolean;
  feedback?: string;
}

/**
 * A component to display the verification results for a single CLO.
 * Clearly shows the CLO text, the identified Bloom's level, and the alignment status.
 */
export const VerificationResultCard: React.FC<VerificationResultCardProps> = ({
  cloText,
  bloomLevel,
  isAligned,
  feedback,
}) => {
  return (
    <div className={`p-5 rounded-2xl border-2 transition-all duration-300 ${
      isAligned 
        ? 'bg-green-50 border-green-200 shadow-sm shadow-green-100' 
        : 'bg-red-50 border-red-200 shadow-sm shadow-red-100'
    }`}>
      <div className="flex flex-col sm:flex-row justify-between items-start gap-3 mb-4">
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-full ${isAligned ? 'bg-green-100' : 'bg-red-100'}`}>
            {isAligned ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </div>
          <h4 className={`font-bold text-lg ${isAligned ? 'text-green-800' : 'text-red-800'}`}>
            {isAligned ? 'Aligned' : 'Not Aligned'}
          </h4>
        </div>
        <div className="flex flex-col items-start sm:items-end gap-1">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Identified Level</p>
          <Badge 
            text={`${bloomLevel.code}: ${bloomLevel.name}`} 
            color={isAligned ? 'green' : 'red'} 
          />
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="bg-white/50 p-3 rounded-xl border border-white/20">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Course Learning Outcome</p>
          <p className="text-slate-800 font-medium leading-relaxed italic">"{cloText}"</p>
        </div>
        
        {feedback && (
          <div className="pl-1">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Verification Outcome</p>
            <p className={`text-sm leading-relaxed ${isAligned ? 'text-green-700' : 'text-red-700'}`}>
              {feedback}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
