import React, { useEffect } from 'react';
import { ProjectState } from '../types';
import { generateExecutiveSummary } from '../services/ollamaService';
import { IconSparkles } from './Icons';

interface ReportStepProps {
  state: ProjectState;
  updateState: (updates: Partial<ProjectState>) => void;
  prevStep: () => void;
}

const ReportStep: React.FC<ReportStepProps> = ({ state, updateState, prevStep }) => {
    
  // Automatically generate summary if missing
  useEffect(() => {
    const recommended = state.recommendations.find(r => r.type === 'Recommended');
    if (recommended && !state.report.executiveSummary && !state.isGenerating) {
        generateSummary(recommended);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const generateSummary = async (rec: any) => {
      updateState({ isGenerating: true });
      const summary = await generateExecutiveSummary(state.report.problemStatement, state.analysis, rec);
      updateState({ isGenerating: false });
      if (summary) {
          updateState({ report: { ...state.report, executiveSummary: summary }});
      }
  };
  
  const recommendedOption = state.recommendations.find(r => r.type === 'Recommended');

  return (
    <div className="space-y-8">
      
      {/* Executive Summary Section */}
      <div className="bg-white text-black p-8 rounded-sm shadow-2xl max-w-4xl mx-auto">
        <div className="border-b-2 border-black pb-4 mb-6 flex justify-between items-end">
            <div>
                <h1 className="text-3xl font-bold tracking-tight uppercase">Executive Summary</h1>
                <p className="text-sm text-gray-600 mt-1">RADAR Intelligence Report • {new Date().toLocaleDateString()}</p>
            </div>
            <div className="text-right">
                <span className="block text-xs font-bold uppercase tracking-widest text-gray-500">Security Classification</span>
                <span className="block font-mono text-sm">INTERNAL USE ONLY</span>
            </div>
        </div>

        {state.isGenerating ? (
            <div className="h-48 flex items-center justify-center text-gray-400 animate-pulse">
                Drafting concise summary...
            </div>
        ) : (
             <div className="prose prose-sm max-w-none text-gray-800 leading-relaxed whitespace-pre-line">
                {state.report.executiveSummary}
            </div>
        )}
      </div>

      {/* 5-Slide Decision Pack Preview */}
      <div className="mt-12">
        <h2 className="text-2xl font-semibold text-white mb-6 pl-4 border-l-4 border-radar-accent">5-Slide Decision Pack</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Slide 1: Problem */}
            <div className="aspect-video bg-white text-black p-6 rounded shadow flex flex-col justify-between">
                <div>
                    <div className="text-xs text-gray-400 uppercase tracking-widest mb-4">Slide 1: Context</div>
                    <h3 className="text-xl font-bold mb-2">The Problem</h3>
                    <p className="text-sm text-gray-700">{state.report.problemStatement}</p>
                </div>
                <div className="h-2 w-full bg-radar-900/10 rounded-full"></div>
            </div>

            {/* Slide 2: Methods */}
            <div className="aspect-video bg-white text-black p-6 rounded shadow flex flex-col justify-between">
                <div>
                     <div className="text-xs text-gray-400 uppercase tracking-widest mb-4">Slide 2: Methodology</div>
                    <h3 className="text-xl font-bold mb-2">Sources & Approach</h3>
                     <p className="text-sm text-gray-700">Analyzed {state.sources.length} sources regarding {state.report.problemStatement.slice(0, 30)}... focusing on defensible intelligence.</p>
                </div>
                <ul className="text-xs text-gray-500 space-y-1">
                    {state.sources.slice(0, 3).map(s => <li key={s.id}>• {s.title}</li>)}
                </ul>
            </div>

            {/* Slide 3: Finding 1 */}
            <div className="aspect-video bg-white text-black p-6 rounded shadow flex flex-col justify-between">
                <div>
                     <div className="text-xs text-gray-400 uppercase tracking-widest mb-4">Slide 3: Key Finding</div>
                    <h3 className="text-xl font-bold mb-2">Core Insight</h3>
                    <p className="text-lg font-medium text-indigo-700">{state.analysis.insights}</p>
                </div>
                <div className="flex gap-2">
                    <div className="h-16 w-1/3 bg-gray-200 rounded"></div>
                    <div className="h-16 w-1/3 bg-gray-300 rounded"></div>
                    <div className="h-16 w-1/3 bg-indigo-500 rounded"></div>
                </div>
            </div>

             {/* Slide 4: Finding 2 */}
            <div className="aspect-video bg-white text-black p-6 rounded shadow flex flex-col justify-between">
                <div>
                     <div className="text-xs text-gray-400 uppercase tracking-widest mb-4">Slide 4: Validation</div>
                    <h3 className="text-xl font-bold mb-2">Hypothesis & Trends</h3>
                     <ul className="list-disc list-inside text-sm text-gray-700">
                        {state.analysis.trends.slice(0, 3).map((t, i) => <li key={i}>{t}</li>)}
                     </ul>
                </div>
                 <div className="text-xs text-gray-500 italic mt-2">"What would falsify this?" - Tested against anomalies.</div>
            </div>

             {/* Slide 5: Rec */}
             <div className="aspect-video bg-indigo-900 text-white p-6 rounded shadow flex flex-col justify-between border-2 border-indigo-500">
                <div>
                     <div className="text-xs text-indigo-300 uppercase tracking-widest mb-4">Slide 5: Recommendation</div>
                    <h3 className="text-xl font-bold mb-1">{recommendedOption?.title}</h3>
                    <p className="text-sm text-indigo-100 mb-4">{recommendedOption?.description}</p>
                    <div className="flex gap-4 text-xs font-mono">
                         <span className="bg-indigo-800 px-2 py-1 rounded">Timeline: {recommendedOption?.timeline}</span>
                         <span className="bg-indigo-800 px-2 py-1 rounded">Est: {recommendedOption?.costEstimate}</span>
                    </div>
                </div>
            </div>
        </div>
      </div>

      <div className="flex justify-start">
          <button onClick={prevStep} className="text-gray-400 hover:text-white px-4 py-2">
            &larr; Back to Options
          </button>
      </div>
    </div>
  );
};

export default ReportStep;
