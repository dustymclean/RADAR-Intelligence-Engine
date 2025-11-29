import React from 'react';
import { ProjectState } from '../types';

interface DocumentStepProps {
  state: ProjectState;
  updateState: (updates: Partial<ProjectState>) => void;
  nextStep: () => void;
  prevStep: () => void;
}

const DocumentStep: React.FC<DocumentStepProps> = ({ state, updateState, nextStep, prevStep }) => {
  return (
    <div className="space-y-6">
      <div className="bg-radar-800 p-6 rounded-lg border border-radar-700">
        <h2 className="text-xl font-semibold text-white mb-2">3. Document Methodology</h2>
        <p className="text-gray-400 mb-6 text-sm">Ensure reproducibility and credibility. Define the structure before advising.</p>

        <div className="space-y-6">
            <div className="p-4 bg-radar-900 rounded border-l-4 border-radar-accent">
                <h4 className="text-white font-medium mb-1">Problem Statement</h4>
                <p className="text-gray-300 text-sm">{state.report.problemStatement}</p>
            </div>

            <div>
                <h4 className="text-white font-medium mb-2">Methods Appendix Preview</h4>
                <div className="bg-white/5 p-4 rounded text-sm text-gray-300 font-mono">
                    <p className="mb-2 text-xs uppercase text-gray-500">Datasets Utilized:</p>
                    <ul className="list-decimal list-inside space-y-1">
                        {state.sources.map(s => (
                            <li key={s.id}>
                                {s.title} <span className="text-gray-500">({s.reliability}, {s.dateCollected})</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            
            <div className="bg-yellow-900/20 p-4 rounded border border-yellow-900/50">
                <h4 className="text-yellow-500 font-medium text-sm mb-1">Compliance Check</h4>
                <ul className="text-sm text-yellow-200 space-y-1">
                    <li className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="accent-yellow-500" />
                        <span>Sources verified for date and license.</span>
                    </li>
                    <li className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="accent-yellow-500" />
                        <span>Analysis free of obvious confirmation bias.</span>
                    </li>
                    <li className="flex items-center gap-2">
                         <input type="checkbox" defaultChecked className="accent-yellow-500" />
                        <span>Methodology is reproducible from appendix.</span>
                    </li>
                </ul>
            </div>
        </div>
      </div>

      <div className="flex justify-between">
          <button onClick={prevStep} className="text-gray-400 hover:text-white px-4 py-2">
            &larr; Back
          </button>
          <button
            onClick={nextStep}
            className="bg-radar-accent hover:bg-blue-600 text-white font-bold py-2 px-6 rounded shadow-lg shadow-blue-900/20 transition-all"
          >
            Proceed to Advise &rarr;
          </button>
      </div>
    </div>
  );
};

export default DocumentStep;