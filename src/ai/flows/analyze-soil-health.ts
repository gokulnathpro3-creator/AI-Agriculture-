'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing soil health based on historical data,
 * weather patterns, and fertilizer usage. It provides a clear analysis of the current soil state for farmers.
 *
 * - analyzeSoilHealth - The main function that triggers the soil health analysis flow.
 * - AnalyzeSoilHealthInput - The input type for the analyzeSoilHealth function.
 * - AnalyzeSoilHealthOutput - The output type for the analyzeSoilHealth function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSoilHealthInputSchema = z.object({
  harvestHistory: z
    .string()
    .describe(
      'A record of past crops harvested, including type and yield (e.g., "Wheat - 5 tons, Corn - 7 tons").'
    ),
  currentCrop: z
    .string()
    .describe('The type of crop currently planted in the field (e.g., "Soybeans").'),
  weatherConditions: z
    .string()
    .describe(
      'Current weather conditions, including temperature, rainfall, and humidity (e.g., "Temperature: 25C, Rainfall: 5mm, Humidity: 70%").'
    ),
  fertilizerUsage: z
    .string()
    .describe(
      'A record of fertilizers used, including type and quantity (e.g., "Nitrogen - 100kg, Phosphorus - 50kg").'
    ),
  landAge: z
    .number()
    .describe('The age of the land in years. If unknown, estimate a random number between 1 and 100.'),
  language: z.string().describe('The language for the output (e.g., "en" or "ta").'),
});

export type AnalyzeSoilHealthInput = z.infer<typeof AnalyzeSoilHealthInputSchema>;

const AnalyzeSoilHealthOutputSchema = z.object({
  overallHealth: z.number().describe('Overall soil health percentage from 0 to 100.'),
  nitrogen: z.number().describe('Nitrogen level percentage from 0 to 100.'),
  phosphorus: z.number().describe('Phosphorus level percentage from 0 to 100.'),
  potassium: z.number().describe('Potassium level percentage from 0 to 100.'),
  recommendations: z
    .string()
    .describe(
      'Actionable recommendations for improving soil health based on the analysis. The recommendations should be in the requested language.'
    ),
});


export type AnalyzeSoilHealthOutput = z.infer<typeof AnalyzeSoilHealthOutputSchema>;

export async function analyzeSoilHealth(input: AnalyzeSoilHealthInput): Promise<AnalyzeSoilHealthOutput> {
  return analyzeSoilHealthFlow(input);
}

const analyzeSoilHealthPrompt = ai.definePrompt({
  name: 'analyzeSoilHealthPrompt',
  input: {schema: AnalyzeSoilHealthInputSchema},
  output: {schema: AnalyzeSoilHealthOutputSchema},
  prompt: `You are an expert soil health analyst. The data provided is from in-ground sensors. Based on the following data, provide a clear analysis of the overall soil health and direct, actionable recommendations for improvement. Do not recommend performing a separate soil test.
The output for recommendations must be in the specified language: {{{language}}}. If Tamil is requested, use Tamil script.

Data:
- Harvest History: {{{harvestHistory}}}
- Current Crop: {{{currentCrop}}}
- Weather Conditions: {{{weatherConditions}}}
- Fertilizer Usage: {{{fertilizerUsage}}}
- Land Age: {{{landAge}}} years

Your task is to:
1.  Calculate the percentage for overall soil health, Nitrogen (N), Phosphorus (P), and Potassium (K). These should be numbers between 0 and 100. A healthy soil will have high percentages.
2.  Provide actionable recommendations for improving soil health in the requested language ({{{language}}}).
`,
});

const analyzeSoilHealthFlow = ai.defineFlow(
  {
    name: 'analyzeSoilHealthFlow',
    inputSchema: AnalyzeSoilHealthInputSchema,
    outputSchema: AnalyzeSoilHealthOutputSchema,
  },
  async input => {
    const {output} = await analyzeSoilHealthPrompt(input);
    return output!;
  }
);
