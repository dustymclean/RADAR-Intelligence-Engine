import React from 'react';
import { ProjectState } from '../types';
import { IconSparkles } from './Icons';
import { analyzeSources } from '../services/ollamaService';

interface AnalyzeStepProps {
  state: ProjectState;
  updateState: (updates: Partial<ProjectState>) => void;
  nextStep: () => void;
  prevStep: () => void;
}

const AnalyzeStep: React.FC<AnalyzeStepProps> = ({ state, updateState, nextStep, prevStep }) => {
  
  const handleRunAnalysis = async () => {
    updateState({ isGenerating: true });
    const result = await analyzeSources(state.sources, state.report.problemStatement);
    updateState({ isGenerating: false });
    
    if (result) {
        updateState({ analysis: result });
    }
  };

  const hasAnalysis = state.analysis.insights.length > 0;

  return (
    <div className="space-y-6">
      <div className="bg-radar-800 p-6 rounded-lg border border-radar-700">
        <div className="flex justify-between items-start mb-4">
            <div>
                <h2 className="text-xl font-semibold text-white">2. Analyze Findings</h2>
                <p className="text-gray-400 text-sm">Triangulate data to reveal trends, anomalies, and insights.</p>
            </div>
            <button
                onClick={handleRunAnalysis}
                disabled={state.isGenerating}
                className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white px-4 py-2 rounded font-medium shadow-lg transition-all disabled:opacity-70"
            >
                {state.isGenerating ? (
                    <span className="animate-pulse">Processing...</span>
                ) : (
                    <>
                        <IconSparkles className="w-4 h-4" />
                        Generate AI Analysis
                    </>
                )}
            </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Insights & Hypothesis */}
            <div className="space-y-4">
                <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Core Insight</label>
                    <textarea
                        className="w-full bg-radar-900 border border-radar-700 rounded p-3 text-white h-32 focus:border-radar-accent outline-none"
                        placeholder="What is the single most important thing the data tells us?"
                        value={state.analysis.insights}
                        onChange={(e) => updateState({ analysis: { ...state.analysis, insights: e.target.value } })}
                    />
                </div>
                <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Working Hypothesis</label>
                    <textarea
                        className="w-full bg-radar-900 border border-radar-700 rounded p-3 text-white h-32 focus:border-radar-accent outline-none"
                        placeholder="What would falsify this?"
                        value={state.analysis.hypothesis}
                        onChange={(e) => updateState({ analysis: { ...state.analysis, hypothesis: e.target.value } })}
                    />
                </div>
            </div>

            {/* Trends & Anomalies */}
            <div className="space-y-4">
                 <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Trends (Patterns)</label>
                    <div className="bg-radar-900 border border-radar-700 rounded p-3 min-h-[120px]">
                        {state.analysis.trends.length > 0 ? (
                            <ul className="list-disc list-inside space-y-1">
                                {state.analysis.trends.map((t, i) => (
                                    <li key={i} className="text-sm text-gray-300">{t}</li>
                                ))}
                            </ul>
                        ) : (
                            <span className="text-gray-600 text-sm italic">No trends identified yet...</span>
                        )}
                    </div>
                </div>
                <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Anomalies (Outliers)</label>
                    <div className="bg-radar-900 border border-radar-700 rounded p-3 min-h-[120px]">
                         {state.analysis.anomalies.length > 0 ? (
                            <ul className="list-disc list-inside space-y-1">
                                {state.analysis.anomalies.map((t, i) => (
                                    <li key={i} className="text-sm text-gray-300">{t}</li>
                                ))}
                            </ul>
                        ) : (
                            <span className="text-gray-600 text-sm italic">No anomalies identified yet...</span>
                        )}
                    </div>
                </div>
            </div>
        </div>
      </div>

      <div className="flex justify-between">
          <button onClick={prevStep} className="text-gray-400 hover:text-white px-4 py-2">
            &larr; Back
          </button>
          <button
            onClick={nextStep}
            disabled={!hasAnalysis}
            className="bg-radar-accent hover:bg-blue-600 text-white font-bold py-2 px-6 rounded shadow-lg shadow-blue-900/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Proceed to Document &rarr;
          </button>
      </div>
    </div>
  );
};

export default AnalyzeStep;
