
import React from 'react';
import { SavedAnalysis } from '../types';
import { PLO_DATA } from '../constants';
import { Badge } from './Badge';

interface ReportSummaryProps {
  savedAnalyses: SavedAnalysis[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export const ReportSummary: React.FC<ReportSummaryProps> = ({ 
  savedAnalyses, 
  onClose, 
  onRemove,
  onClear 
}) => {
  const printReport = () => {
    window.print();
  };

  if (savedAnalyses.length === 0) {
    return (
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl">
          <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">No Analyses Saved</h3>
          <p className="text-slate-600 mb-8">Analyze some CLOs and add them to the report to generate a summary for the committee.</p>
          <button 
            onClick={onClose}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all"
          >
            Back to Verifier
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-6xl my-8 shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white rounded-t-3xl z-10">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Curriculum Review Report</h2>
            <p className="text-sm text-slate-500">Summary of CLO Alignment & Bloom's Taxonomy Assessment</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={printReport}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-all flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Print Report
            </button>
            <button 
              onClick={onClear}
              className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 font-semibold rounded-xl transition-all flex items-center gap-2"
            >
              Clear All
            </button>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-full transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto print:overflow-visible">
          <div className="print:block hidden mb-8 text-center">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Curriculum Review Committee Report</h1>
            <p className="text-slate-500">Generated on {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}</p>
            <hr className="my-6 border-slate-200" />
          </div>

          <div className="space-y-12">
            {/* Mapping Matrix Section */}
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 print:border-slate-300">
              <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
                CLO-to-PLO Mapping Matrix
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr>
                      <th className="p-3 bg-white border border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider sticky left-0 z-10">CLO Statement</th>
                      {PLO_DATA.map(plo => (
                        <th key={plo.code} className="p-3 bg-white border border-slate-200 text-center text-[10px] font-bold text-slate-500 uppercase tracking-wider min-w-[60px]" title={plo.outcome}>
                          {plo.code}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {savedAnalyses.map((analysis, idx) => (
                      <tr key={analysis.id} className="hover:bg-white/50 transition-colors">
                        <td className="p-3 border border-slate-200 bg-white sticky left-0 z-10">
                          <div className="flex items-center gap-2">
                            <span className="flex-shrink-0 w-5 h-5 bg-slate-800 text-white rounded-full flex items-center justify-center text-[10px] font-bold">
                              {idx + 1}
                            </span>
                            <p className="text-xs text-slate-700 line-clamp-2 italic leading-relaxed">"{analysis.cloText}"</p>
                          </div>
                        </td>
                        {PLO_DATA.map(plo => {
                          const alignment = analysis.result.ploAnalysis.find(a => a.code === plo.code);
                          const isSuggested = analysis.result.bestPloSuggestion.some(s => s.suggestedPlo === plo.code);
                          
                          return (
                            <td key={plo.code} className="p-3 border border-slate-200 text-center">
                              {alignment?.isAligned ? (
                                <div className="flex flex-col items-center gap-1">
                                  <div className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto" title="Aligned">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                  </div>
                                  <span className="text-[8px] font-bold text-green-600 uppercase">Target</span>
                                </div>
                              ) : isSuggested ? (
                                <div className="flex flex-col items-center gap-1">
                                  <div className="w-6 h-6 bg-purple-50 text-purple-400 rounded-full flex items-center justify-center mx-auto border border-purple-100 border-dashed" title="Suggested Fit">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                  </div>
                                  <span className="text-[8px] font-bold text-purple-400 uppercase">Suggest</span>
                                </div>
                              ) : (
                                <span className="text-slate-200">—</span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 flex gap-6 text-[10px] font-medium text-slate-500">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-2 w-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Verified Target Alignment</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-50 text-purple-400 rounded-full flex items-center justify-center border border-purple-100 border-dashed">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-2 w-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <span>AI-Suggested Potential Fit</span>
                </div>
              </div>
            </div>

            {savedAnalyses.map((analysis, index) => (
              <div key={analysis.id} className="relative group">
                <div className="absolute -left-4 top-0 bottom-0 w-1 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity print:hidden"></div>
                
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <span className="bg-slate-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                      {index + 1}
                    </span>
                    <h3 className="text-xl font-bold text-slate-800">{analysis.year} CLO Analysis</h3>
                  </div>
                  <button 
                    onClick={() => onRemove(analysis.id)}
                    className="text-red-400 hover:text-red-600 p-1 transition-colors print:hidden"
                    title="Remove from report"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* CLO & Bloom's */}
                  <div className="lg:col-span-2 space-y-6">
                    <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Course Learning Outcome</p>
                      <p className="text-slate-800 font-medium italic leading-relaxed">"{analysis.cloText}"</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Bloom's Assessment</p>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge 
                            text={`${analysis.result.identifiedLevel.code}: ${analysis.result.identifiedLevel.name}`} 
                            color={analysis.result.isCompliant ? 'green' : 'red'} 
                          />
                          <span className={`text-xs font-bold ${analysis.result.isCompliant ? 'text-green-600' : 'text-red-600'}`}>
                            {analysis.result.isCompliant ? 'COMPLIANT' : 'NON-COMPLIANT'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{analysis.result.feedback}</p>
                      </div>

                      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Soft Skills Mapping</p>
                        <div className="flex flex-wrap gap-1">
                          {analysis.result.softSkillsSuggestions.map(skill => (
                            <Badge key={skill.code} text={skill.code} color="blue" />
                          ))}
                        </div>
                        <p className="text-[10px] text-slate-400 mt-2 italic">
                          {analysis.result.softSkillsSuggestions.map(s => s.category).join(', ')}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* PLO Alignment Table */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm h-full">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4">PLO Alignment Summary</p>
                    <div className="space-y-3">
                      {analysis.result.ploAnalysis.map(plo => {
                        const ploInfo = PLO_DATA.find(p => p.code === plo.code);
                        return (
                          <div key={plo.code} className="flex items-start gap-3 pb-2 border-b border-slate-50 last:border-0">
                            <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${plo.isAligned ? 'bg-green-500' : 'bg-red-500'}`}></div>
                            <div>
                              <p className="text-xs font-bold text-slate-800">{plo.code}</p>
                              <p className="text-[10px] text-slate-500 line-clamp-1" title={ploInfo?.outcome}>
                                {ploInfo?.outcome}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    
                    <div className="mt-4 pt-4 border-top border-slate-100">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Suggested PLOs</p>
                      <div className="flex flex-wrap gap-1">
                        {analysis.result.bestPloSuggestion.map(plo => (
                          <Badge key={plo.suggestedPlo} text={plo.suggestedPlo} color="purple" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {index < savedAnalyses.length - 1 && (
                  <hr className="mt-12 border-slate-100 print:border-slate-300" />
                )}
              </div>
            ))}
          </div>

          {/* Footer for print */}
          <div className="mt-16 pt-8 border-t border-slate-200 hidden print:grid grid-cols-2 gap-8">
            <div>
              <p className="text-sm font-bold text-slate-800 mb-8">Committee Chairperson Signature</p>
              <div className="border-b border-slate-400 w-48 mb-2"></div>
              <p className="text-xs text-slate-500">Date: ____________________</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-400 italic">This report was automatically generated by CLO Verifier AI.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
