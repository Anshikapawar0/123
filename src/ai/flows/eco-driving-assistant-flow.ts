'use server';
/**
 * @fileOverview An AI Eco-Driving Assistant that provides personalized tips on maximizing electric scooter range
 * and reducing environmental footprint.
 *
 * - ecoDrivingAssistant - A function that handles the eco-driving assistant process.
 * - EcoDrivingAssistantInput - The input type for the ecoDrivingAssistant function.
 * - EcoDrivingAssistantOutput - The return type for the ecoDrivingAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const EcoDrivingAssistantInputSchema = z.object({
  scooterModel: z.string().describe('The model of the electric scooter.'),
  ridingStyle: z
    .enum(['aggressive', 'moderate', 'conservative'])
    .describe('The user\u0027s typical riding style.'),
  currentRangeKm: z
    .number()
    .optional()
    .describe('The current estimated range of the scooter in kilometers, if known.'),
});
export type EcoDrivingAssistantInput = z.infer<
  typeof EcoDrivingAssistantInputSchema
>;

const EcoDrivingAssistantOutputSchema = z.object({
  ecoDrivingTips: z
    .array(z.string())
    .describe('A list of personalized eco-driving tips.'),
  environmentalImpactFacts: z
    .array(z.string())
    .describe('A list of facts about the environmental benefits of electric mobility.'),
});
export type EcoDrivingAssistantOutput = z.infer<
  typeof EcoDrivingAssistantOutputSchema
>;

export async function ecoDrivingAssistant(
  input: EcoDrivingAssistantInput
): Promise<EcoDrivingAssistantOutput> {
  return ecoDrivingAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'ecoDrivingAssistantPrompt',
  input: { schema: EcoDrivingAssistantInputSchema },
  output: { schema: EcoDrivingAssistantOutputSchema },
  prompt: `You are an AI Eco-Driving Assistant for electric scooters. Your goal is to provide personalized tips to maximize range and reduce environmental footprint.

Consider the user's scooter model: {{{scooterModel}}}
Consider the user's riding style: {{{ridingStyle}}}
{{#if currentRangeKm}}Current estimated range: {{{currentRangeKm}}} km
{{/if}}

Provide 3-5 concise, actionable eco-driving tips tailored to their riding style and scooter model.
Also, provide 2-3 engaging facts about the environmental benefits of electric mobility.

Ensure the output is formatted as a JSON object with two fields: 'ecoDrivingTips' (an array of strings) and 'environmentalImpactFacts' (an array of strings).`,
});

const ecoDrivingAssistantFlow = ai.defineFlow(
  {
    name: 'ecoDrivingAssistantFlow',
    inputSchema: EcoDrivingAssistantInputSchema,
    outputSchema: EcoDrivingAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
