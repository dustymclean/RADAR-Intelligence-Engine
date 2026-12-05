import type { Source, Analysis, RecommendationOption } from '../types';

async function local<T>(task: string, payload: unknown): Promise<T | null> {
  try {
    const r = await fetch('/api/radar', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({task,payload})});
    if (!r.ok) throw new Error((await r.json()).error || 'Local Ollama unavailable');
    return (await r.json()).result as T;
  } catch (e) {
    console.warn('Local inference failed; using a labeled manual draft', e);
    return null;
  }
}

export async function analyzeSources(sources: Source[], problemStatement: string): Promise<Analysis> {
  return await local<Analysis>('analyze',{sources,problemStatement}) ?? {
    trends: sources.map(s => 'Evidence inventory: '+s.title+' ('+s.reliability+' reliability, user assigned)'),
    anomalies: ['Not evaluated: compare independent sources manually.'],
    insights: 'MANUAL DRAFT — Ollama unavailable. Review evidence for the question: '+problemStatement,
    hypothesis: 'Unverified: state a falsifiable hypothesis after reviewing the sources.'
  };
}
export async function generateRecommendations(analysis: Analysis, problemStatement: string): Promise<RecommendationOption[]> {
  return await local<RecommendationOption[]>('advise',{analysis,problemStatement}) ?? [
    {type:'Recommended',title:'Manual draft: validate and pilot',description:'Review the evidence, then design a reversible pilot.',pros:['Preserves options'],cons:['Requires independent review'],costEstimate:'Not estimated',timeline:'Not estimated'},
    {type:'Conservative',title:'Manual draft: gather evidence',description:'Defer consequential action until evidence gaps are resolved.',pros:['Limits exposure'],cons:['Delays decisions'],costEstimate:'Not estimated',timeline:'Not estimated'},
    {type:'Aspirational',title:'Manual draft: investigate broader alternatives',description:'Assess additional options and validate feasibility before committing.',pros:['Expands possibilities'],cons:['Higher uncertainty'],costEstimate:'Not estimated',timeline:'Not estimated'}
  ];
}
export async function generateExecutiveSummary(problem: string, analysis: Analysis, recommendation: RecommendationOption): Promise<string> {
  return await local<string>('report',{problem,analysis,recommendation}) ?? 'MANUAL DRAFT — Ollama unavailable; verify before use.\n\nThe ask: '+problem+'\n\nThe proposed option: '+recommendation.title+' — '+recommendation.description+'\n\nEvidence review: '+analysis.insights;
}
