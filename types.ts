export type RadarStep = 'RETRIEVE' | 'ANALYZE' | 'DOCUMENT' | 'ADVISE' | 'REPORT';

export interface Source {
  id: string;
  url: string;
  title: string;
  content: string; // Summarized content or raw text
  dateCollected: string;
  reliability: 'High' | 'Medium' | 'Low';
}

export interface Analysis {
  trends: string[];
  anomalies: string[];
  insights: string;
  hypothesis: string;
}

export interface RecommendationOption {
  type: 'Recommended' | 'Conservative' | 'Aspirational';
  title: string;
  description: string;
  pros: string[];
  cons: string[];
  costEstimate: string;
  timeline: string;
}

export interface Report {
  executiveSummary: string; // Max 250 words
  problemStatement: string;
}

export interface ProjectState {
  title: string;
  currentStep: RadarStep;
  sources: Source[];
  analysis: Analysis;
  recommendations: RecommendationOption[];
  report: Report;
  isGenerating: boolean;
}

export const INITIAL_PROJECT_STATE: ProjectState = {
  title: "New Strategic Assessment",
  currentStep: 'RETRIEVE',
  sources: [],
  analysis: {
    trends: [],
    anomalies: [],
    insights: "",
    hypothesis: ""
  },
  recommendations: [],
  report: {
    executiveSummary: "",
    problemStatement: ""
  },
  isGenerating: false
};