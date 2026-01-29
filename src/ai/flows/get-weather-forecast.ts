'use server';
/**
 * @fileOverview A Genkit flow to get a 7-day weather forecast for a given location.
 *
 * - getWeatherForecast - The main function that triggers the weather forecast flow.
 * - GetWeatherForecastInput - The input type for the getWeatherForecast function.
 * - GetWeatherForecastOutput - The output type for the getWeatherForecast function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetWeatherForecastInputSchema = z.object({
  location: z.string().describe('The location for the weather forecast (e.g., "Chennai, Tamil Nadu, India").'),
  language: z.string().describe('The language for the day names (e.g., "en" or "ta").'),
});
export type GetWeatherForecastInput = z.infer<typeof GetWeatherForecastInputSchema>;

const WeatherDataSchema = z.object({
    day: z.string().describe('The day of the week. Use the requested language.'),
    temp: z.number().describe('The temperature in Celsius.'),
    condition: z.enum(['Sunny', 'Cloudy', 'Rainy', 'Stormy']).describe('The weather condition.'),
    humidity: z.number().describe('The humidity percentage.'),
    windSpeed: z.number().describe('The wind speed in km/h.'),
});

const GetWeatherForecastOutputSchema = z.object({
    forecast: z.array(WeatherDataSchema).length(7).describe('A 7-day weather forecast array.'),
});
export type GetWeatherForecastOutput = z.infer<typeof GetWeatherForecastOutputSchema>;


export async function getWeatherForecast(input: GetWeatherForecastInput): Promise<GetWeatherForecastOutput> {
  return getWeatherForecastFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getWeatherForecastPrompt',
  input: {schema: GetWeatherForecastInputSchema},
  output: {schema: GetWeatherForecastOutputSchema},
  prompt: `You are a highly accurate weather forecasting service with access to up-to-the-minute global weather data. Provide the current and a 7-day weather forecast for the given location: {{{location}}}. Your data must be as accurate as possible for the current date.

The first day in the forecast must be today. The day names must be in the requested language: {{{language}}}.
For Tamil, use: 'இன்று', 'நாளை', 'நாள் 3', 'நாள் 4', 'நாள் 5', 'நாள் 6', 'நாள் 7'.
For English, use: 'Today', 'Tomorrow', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'.

For the first day (today), you must provide accurate current values for temp, condition, humidity, and windSpeed.
For the other 6 days in the forecast, you only need to provide temp and condition. You can set humidity and windSpeed to 0 for these future days.

The output must be a JSON object matching the provided schema, with no additional text or explanation.
`,
});

const getWeatherForecastFlow = ai.defineFlow(
  {
    name: 'getWeatherForecastFlow',
    inputSchema: GetWeatherForecastInputSchema,
    outputSchema: GetWeatherForecastOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
