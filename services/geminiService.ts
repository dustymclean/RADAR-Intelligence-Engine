import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Source, Analysis, RecommendationOption, Report } from "../types";

const getAI = () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        console.error("API Key missing");
        return null;
    }
    return new GoogleGenAI({ apiKey });
};

const SYSTEM_INSTRUCTION = `You are an expert Intelligence Officer using the R.A.D.A.R. methodology (Retrieve, Analyze, Document, Advise, Report). 
Your goal is to engineer intelligence that is repeatable, defensible, and decision-ready.
Always prioritize clarity, brevity, and actionable insights.`;

export const analyzeSources = async (sources: Source[], problemStatement: string): Promise<Analysis | null> => {
    const ai = getAI();
    if (!ai) return null;

    const prompt = `
    Problem Statement: ${problemStatement}
    
    Data Sources:
    ${sources.map(s => `- [${s.reliability}] ${s.title}: ${s.content}`).join('\n')}

    Perform the 'Analyze' step of R.A.D.A.R. 
    1. Identify key trends across these sources.
    2. Identify anomalies or conflicting data.
    3. Synthesize a core insight.
    4. Formulate a working hypothesis.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                systemInstruction: SYSTEM_INSTRUCTION,
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        trends: { type: Type.ARRAY, items: { type: Type.STRING } },
                        anomalies: { type: Type.ARRAY, items: { type: Type.STRING } },
                        insights: { type: Type.STRING },
                        hypothesis: { type: Type.STRING }
                    },
                    required: ["trends", "anomalies", "insights", "hypothesis"]
                }
            }
        });

        return JSON.parse(response.text) as Analysis;
    } catch (e) {
        console.error("Analysis failed", e);
        return null;
    }
};

export const generateRecommendations = async (analysis: Analysis, problemStatement: string): Promise<RecommendationOption[] | null> => {
    const ai = getAI();
    if (!ai) return null;

    const prompt = `
    Based on the analysis below for the problem: "${problemStatement}"
    
    Analysis:
    Insight: ${analysis.insights}
    Hypothesis: ${analysis.hypothesis}
    Trends: ${analysis.trends.join(', ')}

    Perform the 'Advise' step of R.A.D.A.R. using the "3-option rule".
    Provide 3 distinct options:
    1. Recommended Option (The best balanced path).
    2. Conservative Fallback (Low risk, lower reward).
    3. Aspirational Option (High risk, high reward).
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                systemInstruction: SYSTEM_INSTRUCTION,
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            type: { type: Type.STRING, enum: ["Recommended", "Conservative", "Aspirational"] },
                            title: { type: Type.STRING },
                            description: { type: Type.STRING },
                            pros: { type: Type.ARRAY, items: { type: Type.STRING } },
                            cons: { type: Type.ARRAY, items: { type: Type.STRING } },
                            costEstimate: { type: Type.STRING },
                            timeline: { type: Type.STRING }
                        },
                        required: ["type", "title", "description", "pros", "cons", "costEstimate", "timeline"]
                    }
                }
            }
        });

        return JSON.parse(response.text) as RecommendationOption[];
    } catch (e) {
        console.error("Advice generation failed", e);
        return null;
    }
};

export const generateExecutiveSummary = async (
    problem: string, 
    analysis: Analysis, 
    recommendation: RecommendationOption
): Promise<string | null> => {
    const ai = getAI();
    if (!ai) return null;

    const prompt = `
    Perform the 'Document' step. Write a strict 1-Page Executive Summary (max 250 words) in plain language.
    
    Context:
    Problem: ${problem}
    Key Insight: ${analysis.insights}
    Selected Recommendation: ${recommendation.title} (${recommendation.description})
    
    Structure:
    1. The Ask (Problem)
    2. The Answer (Recommendation)
    3. The Why (Evidence)
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                systemInstruction: SYSTEM_INSTRUCTION,
            }
        });

        return response.text;
    } catch (e) {
        console.error("Summary generation failed", e);
        return null;
    }
};
