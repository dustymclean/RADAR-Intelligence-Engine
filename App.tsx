import React, { useState } from 'react';
import { ProjectState, INITIAL_PROJECT_STATE, RadarStep } from './types';
import RetrieveStep from './components/RetrieveStep';
import AnalyzeStep from './components/AnalyzeStep';
import DocumentStep from './components/DocumentStep';
import AdviseStep from './components/AdviseStep';
import ReportStep from './components/ReportStep';
import { IconRetrieve, IconAnalyze, IconDocument, IconAdvise, IconReport } from './components/Icons';

const App: React.FC = () => {
  const [projectState, setProjectState] = useState<ProjectState>(INITIAL_PROJECT_STATE);

  const updateState = (updates: Partial<ProjectState>) => {
    setProjectState(prev => ({ ...prev, ...updates }));
  };

  const setStep = (step: RadarStep) => {
    updateState({ currentStep: step });
  };

  const steps: { id: RadarStep; label: string; icon: React.FC<{className?: string}> }[] = [
    { id: 'RETRIEVE', label: 'Retrieve', icon: IconRetrieve },
    { id: 'ANALYZE', label: 'Analyze', icon: IconAnalyze },
    { id: 'DOCUMENT', label: 'Document', icon: IconDocument },
    { id: 'ADVISE', label: 'Advise', icon: IconAdvise },
    { id: 'REPORT', label: 'Report', icon: IconReport },
  ];

  const currentStepIndex = steps.findIndex(s => s.id === projectState.currentStep);

  const renderStep = () => {
    switch (projectState.currentStep) {
      case 'RETRIEVE':
        return <RetrieveStep state={projectState} updateState={updateState} nextStep={() => setStep('ANALYZE')} />;
      case 'ANALYZE':
        return <AnalyzeStep state={projectState} updateState={updateState} nextStep={() => setStep('DOCUMENT')} prevStep={() => setStep('RETRIEVE')} />;
      case 'DOCUMENT':
        return <DocumentStep state={projectState} updateState={updateState} nextStep={() => setStep('ADVISE')} prevStep={() => setStep('ANALYZE')} />;
      case 'ADVISE':
        return <AdviseStep state={projectState} updateState={updateState} nextStep={() => setStep('REPORT')} prevStep={() => setStep('DOCUMENT')} />;
      case 'REPORT':
        return <ReportStep state={projectState} updateState={updateState} prevStep={() => setStep('ADVISE')} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-radar-900 text-gray-100 flex flex-col font-sans">
      
      {/* Header */}
      <header className="border-b border-radar-700 bg-radar-900/95 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">
                R
            </div>
            <span className="font-bold tracking-tight text-xl">RADAR <span className="text-gray-500 font-normal">Intelligence Engine</span></span>
          </div>
          <div className="text-xs text-gray-500 font-mono">
            {projectState.sources.length} SOURCES • {projectState.recommendations.length > 0 ? 'DRAFT OPTIONS READY' : 'IN PROGRESS'}
          </div>
        </div>
      </header>

      {/* Progress Stepper */}
      <div className="bg-radar-800 border-b border-radar-700">
        <div className="max-w-5xl mx-auto px-4 py-4">
            <div className="flex justify-between items-center relative">
                {/* Connecting Line */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-radar-700 z-0 hidden md:block"></div>
                <div 
                    className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-radar-accent z-0 transition-all duration-500 ease-in-out hidden md:block" 
                    style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
                ></div>

                {steps.map((step, index) => {
                    const isActive = step.id === projectState.currentStep;
                    const isCompleted = index < currentStepIndex;
                    const Icon = step.icon;

                    return (
                        <div key={step.id} className="relative z-10 flex flex-col items-center group cursor-pointer" onClick={() => isCompleted && setStep(step.id)}>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                                isActive 
                                    ? 'bg-radar-900 border-radar-accent text-radar-accent scale-110 shadow-[0_0_15px_rgba(59,130,246,0.5)]' 
                                    : isCompleted 
                                        ? 'bg-radar-accent border-radar-accent text-white'
                                        : 'bg-radar-900 border-radar-700 text-gray-600'
                            }`}>
                                <Icon className="w-5 h-5" />
                            </div>
                            <span className={`mt-2 text-xs font-medium uppercase tracking-wider transition-colors ${
                                isActive ? 'text-white' : isCompleted ? 'text-gray-400' : 'text-gray-600'
                            }`}>
                                {step.label}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl mx-auto px-4 py-8 w-full">
        <div className="transition-all duration-300 ease-in-out">
             <p className="mb-4 text-sm text-gray-400">Local Ollama • AI and manual drafts require human verification. No external AI service.</p>
             {renderStep()}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-radar-800 mt-auto py-6 text-center text-gray-600 text-sm">
        <p>&copy; {new Date().getFullYear()} RADAR Intelligence Framework. Proprietary Methodology.</p>
      </footer>
    </div>
  );
};

export default App;
