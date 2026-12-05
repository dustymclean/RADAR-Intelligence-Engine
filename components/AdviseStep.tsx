import React from 'react';
import { ProjectState, RecommendationOption } from '../types';
import { IconSparkles, IconCheck } from './Icons';
import { generateRecommendations } from '../services/ollamaService';

interface AdviseStepProps {
  state: ProjectState;
  updateState: (updates: Partial<ProjectState>) => void;
  nextStep: () => void;
  prevStep: () => void;
}

const AdviseStep: React.FC<AdviseStepProps> = ({ state, updateState, nextStep, prevStep }) => {
    
  const handleGenerateOptions = async () => {
    updateState({ isGenerating: true });
    const result = await generateRecommendations(state.analysis, state.report.problemStatement);
    updateState({ isGenerating: false });
    
    if (result) {
        updateState({ recommendations: result });
    }
  };

  const hasOptions = state.recommendations.length === 3;

  return (
    <div className="space-y-6">
      <div className="bg-radar-800 p-6 rounded-lg border border-radar-700">
        <div className="flex justify-between items-start mb-6">
            <div>
                <h2 className="text-xl font-semibold text-white">4. Advise Decision Makers</h2>
                <p className="text-gray-400 text-sm">Implement the "3-option rule": Recommended, Conservative, Aspirational.</p>
            </div>
             <button
                onClick={handleGenerateOptions}
                disabled={state.isGenerating}
                className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white px-4 py-2 rounded font-medium shadow-lg transition-all disabled:opacity-70"
            >
                {state.isGenerating ? (
                    <span className="animate-pulse">Framing Decisions...</span>
                ) : (
                    <>
                        <IconSparkles className="w-4 h-4" />
                        Generate Strategic Options
                    </>
                )}
            </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {hasOptions ? state.recommendations.map((rec, idx) => (
                <div key={idx} className={`relative p-5 rounded-lg border ${
                    rec.type === 'Recommended' ? 'bg-indigo-900/20 border-indigo-500' :
                    rec.type === 'Conservative' ? 'bg-radar-900 border-gray-700' :
                    'bg-radar-900 border-purple-500/50'
                }`}>
                    <div className="mb-3">
                        <span className={`text-xs font-bold px-2 py-1 rounded uppercase tracking-wide ${
                             rec.type === 'Recommended' ? 'bg-indigo-500 text-white' :
                             rec.type === 'Conservative' ? 'bg-gray-700 text-gray-300' :
                             'bg-purple-900 text-purple-200'
                        }`}>{rec.type}</span>
                    </div>
                    
                    <h3 className="text-lg font-bold text-white mb-2">{rec.title}</h3>
                    <p className="text-sm text-gray-300 mb-4 h-20 overflow-y-auto">{rec.description}</p>
                    
                    <div className="space-y-3 text-xs">
                        <div>
                            <span className="text-emerald-400 font-bold block mb-1">Pros</span>
                            <ul className="list-disc list-inside text-gray-400">
                                {rec.pros.slice(0, 2).map((p, i) => <li key={i}>{p}</li>)}
                            </ul>
                        </div>
                        <div>
                            <span className="text-red-400 font-bold block mb-1">Cons</span>
                             <ul className="list-disc list-inside text-gray-400">
                                {rec.cons.slice(0, 2).map((c, i) => <li key={i}>{c}</li>)}
                            </ul>
                        </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/10 flex justify-between text-xs text-gray-400">
                        <span>⏱ {rec.timeline}</span>
                        <span>💰 {rec.costEstimate}</span>
                    </div>
                </div>
            )) : (
                <div className="col-span-3 text-center py-12 bg-radar-900/50 border-2 border-dashed border-radar-700 rounded-lg text-gray-500">
                    No strategic options generated yet. Click "Generate" to begin decision framing.
                </div>
            )}
        </div>
      </div>

      <div className="flex justify-between">
          <button onClick={prevStep} className="text-gray-400 hover:text-white px-4 py-2">
            &larr; Back
          </button>
          <button
            onClick={nextStep}
            disabled={!hasOptions}
            className="bg-radar-accent hover:bg-blue-600 text-white font-bold py-2 px-6 rounded shadow-lg shadow-blue-900/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Proceed to Report &rarr;
          </button>
      </div>
    </div>
  );
};

export default AdviseStep;
