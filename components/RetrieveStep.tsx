import React, { useState } from 'react';
import { ProjectState, Source } from '../types';
import { IconTrash } from './Icons';

interface RetrieveStepProps {
  state: ProjectState;
  updateState: (updates: Partial<ProjectState>) => void;
  nextStep: () => void;
}

const RetrieveStep: React.FC<RetrieveStepProps> = ({ state, updateState, nextStep }) => {
  const [newSource, setNewSource] = useState<Partial<Source>>({
    title: '',
    url: '',
    content: '',
    reliability: 'High'
  });

  const handleAddSource = () => {
    if (!newSource.title || !newSource.content) return;
    
    const source: Source = {
      id: crypto.randomUUID(),
      title: newSource.title || 'Untitled',
      url: newSource.url || '',
      content: newSource.content || '',
      reliability: (newSource.reliability as any) || 'Medium',
      dateCollected: new Date().toISOString().split('T')[0]
    };

    updateState({ sources: [...state.sources, source] });
    setNewSource({ title: '', url: '', content: '', reliability: 'High' });
  };

  const removeSource = (id: string) => {
    updateState({ sources: state.sources.filter(s => s.id !== id) });
  };

  return (
    <div className="space-y-6">
      <div className="bg-radar-800 p-6 rounded-lg border border-radar-700">
        <h2 className="text-xl font-semibold text-white mb-2">1. Retrieve Information</h2>
        <p className="text-gray-400 mb-4 text-sm">Gather verified and reliable information. Focus on defensibility and metadata capture.</p>

        <div className="space-y-4">
             <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Problem Statement</label>
                <input
                    type="text"
                    className="w-full bg-radar-900 border border-radar-700 rounded p-2 text-white focus:border-radar-accent outline-none"
                    placeholder="What problem are we solving?"
                    value={state.report.problemStatement}
                    onChange={(e) => updateState({ report: { ...state.report, problemStatement: e.target.value } })}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Source Title</label>
                    <input
                        type="text"
                        className="w-full bg-radar-900 border border-radar-700 rounded p-2 text-white focus:border-radar-accent outline-none"
                        placeholder="Report Name / Article Title"
                        value={newSource.title}
                        onChange={(e) => setNewSource({ ...newSource, title: e.target.value })}
                    />
                </div>
                <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Reliability</label>
                    <select
                        className="w-full bg-radar-900 border border-radar-700 rounded p-2 text-white focus:border-radar-accent outline-none"
                        value={newSource.reliability}
                        onChange={(e) => setNewSource({ ...newSource, reliability: e.target.value as any })}
                    >
                        <option value="High">High (Peer Reviewed/Official)</option>
                        <option value="Medium">Medium (News/Industry Rep)</option>
                        <option value="Low">Low (Anecdotal/Blog)</option>
                    </select>
                </div>
            </div>
            
            <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Key Findings / Content Snippet</label>
                <textarea
                    className="w-full bg-radar-900 border border-radar-700 rounded p-2 text-white h-24 focus:border-radar-accent outline-none resize-none"
                    placeholder="Paste relevant text or summarize the source here..."
                    value={newSource.content}
                    onChange={(e) => setNewSource({ ...newSource, content: e.target.value })}
                />
            </div>

            <button
                onClick={handleAddSource}
                disabled={!newSource.title || !newSource.content}
                className="bg-radar-700 hover:bg-radar-600 text-white px-4 py-2 rounded text-sm transition-colors disabled:opacity-50"
            >
                + Add Source to Ledger
            </button>
        </div>
      </div>

      <div className="bg-radar-800 p-6 rounded-lg border border-radar-700">
        <h3 className="text-lg font-medium text-white mb-4">Source Ledger ({state.sources.length})</h3>
        {state.sources.length === 0 ? (
            <div className="text-center py-8 text-gray-500 border-2 border-dashed border-radar-700 rounded-lg">
                No sources retrieved yet.
            </div>
        ) : (
            <ul className="space-y-3">
                {state.sources.map(source => (
                    <li key={source.id} className="flex items-start justify-between bg-radar-900 p-3 rounded border border-radar-700 hover:border-gray-500 transition-colors">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className={`text-xs px-2 py-0.5 rounded font-bold ${
                                    source.reliability === 'High' ? 'bg-emerald-900 text-emerald-400' : 
                                    source.reliability === 'Medium' ? 'bg-yellow-900 text-yellow-400' : 
                                    'bg-red-900 text-red-400'
                                }`}>
                                    {source.reliability}
                                </span>
                                <span className="font-medium text-white">{source.title}</span>
                                <span className="text-xs text-gray-500">{source.dateCollected}</span>
                            </div>
                            <p className="text-sm text-gray-400 line-clamp-2">{source.content}</p>
                        </div>
                        <button onClick={() => removeSource(source.id)} className="text-gray-500 hover:text-red-400 ml-4 p-1">
                            <IconTrash className="w-4 h-4" />
                        </button>
                    </li>
                ))}
            </ul>
        )}
      </div>
        
      <div className="flex justify-end">
          <button
            onClick={nextStep}
            disabled={state.sources.length === 0 || !state.report.problemStatement}
            className="bg-radar-accent hover:bg-blue-600 text-white font-bold py-2 px-6 rounded shadow-lg shadow-blue-900/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Proceed to Analyze &rarr;
          </button>
      </div>
    </div>
  );
};

export default RetrieveStep;