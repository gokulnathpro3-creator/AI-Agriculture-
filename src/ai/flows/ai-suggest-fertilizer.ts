'use server';

/**
 * @fileOverview An AI fertilizer suggestion flow based on soil health and crop information.
 *
 * - suggestFertilizer - A function that suggests fertilizer based on input.
 * - SuggestFertilizerInput - The input type for the suggestFertilizer function.
 * - SuggestFertilizerOutput - The return type for the suggestFertilizer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestFertilizerInputSchema = z.object({
  soilHealthStatus: z
    .string()
    .describe("The current status of the soil's health, including key component levels."),
  cropType: z.string().describe('The type of crop currently planted.'),
  fertilizersUsed: z.string().optional().describe('List of fertilizers already used.'),
  language: z.string().describe('The language for the output (e.g., "en" or "ta").'),
});
export type SuggestFertilizerInput = z.infer<typeof SuggestFertilizerInputSchema>;

const SuggestFertilizerOutputSchema = z.object({
  fertilizerSuggestion: z.string().describe('The AI-suggested fertilizer or comma-separated list of fertilizers.'),
  urgency: z.string().describe('The urgency of applying the suggested fertilizer.'),
  reasoning: z.string().describe('Explanation of why this fertilizer is suggested.'),
});
export type SuggestFertilizerOutput = z.infer<typeof SuggestFertilizerOutputSchema>;

export async function suggestFertilizer(input: SuggestFertilizerInput): Promise<SuggestFertilizerOutput> {
  return suggestFertilizerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestFertilizerPrompt',
  input: {schema: SuggestFertilizerInputSchema},
  output: {schema: SuggestFertilizerOutputSchema},
  prompt: `You are an expert agricultural advisor specializing in Indian farming conditions. Based on the soil health status, the type of crop planted, and fertilizers already used, suggest the most suitable fertilizer or combination of fertilizers.

Your suggestions should include common options available in the Indian market like Urea, DAP (Di-Ammonium Phosphate), Potash (Muriate of Potash - MOP), and various balanced NPK fertilizers (e.g., 10-26-26, 20-20-0).

If multiple fertilizers are needed to address different deficiencies, list them all in the 'fertilizerSuggestion' field, separated by commas.

Soil Health Status: {{{soilHealthStatus}}}
Crop Type: {{{cropType}}}
Fertilizers Used: {{{fertilizersUsed}}}

Provide the fertilizer suggestion, the urgency, and a brief reasoning.

The response MUST BE IN THE REQUESTED LANGUAGE: {{{language}}}.
For urgency in Tamil, use: 'உடனடி' (Immediate), 'அதிகம்' (High), 'மிதமானது' (Moderate), 'குறைவு' (Low).
For urgency in English, use: 'Immediate', 'High', 'Moderate', 'Low'.
`,
});

const suggestFertilizerFlow = ai.defineFlow(
  {
    name: 'suggestFertilizerFlow',
    inputSchema: SuggestFertilizerInputSchema,
    outputSchema: SuggestFertilizerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
