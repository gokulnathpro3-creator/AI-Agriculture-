'use server';

import { analyzeSoilHealth, AnalyzeSoilHealthInput, AnalyzeSoilHealthOutput } from '@/ai/flows/analyze-soil-health';
import { suggestFertilizer, SuggestFertilizerInput, SuggestFertilizerOutput } from '@/ai/flows/ai-suggest-fertilizer';

export async function getSoilHealthAnalysis(input: AnalyzeSoilHealthInput): Promise<AnalyzeSoilHealthOutput> {
  try {
    return await analyzeSoilHealth(input);
  } catch (error) {
    console.error("Error in getSoilHealthAnalysis:", error);
    throw new Error("Failed to get soil health analysis from AI.");
  }
}

export async function getFertilizerSuggestion(input: SuggestFertilizerInput): Promise<SuggestFertilizerOutput> {
  try {
    return await suggestFertilizer(input);
  } catch (error) {
    console.error("Error in getFertilizerSuggestion:", error);
    throw new Error("Failed to get fertilizer suggestion from AI.");
  }
}
