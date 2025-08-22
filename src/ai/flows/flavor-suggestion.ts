'use server';

/**
 * @fileOverview Provides personalized ice cream flavor suggestions based on user's past order history.
 *
 * - suggestFlavor - A function that suggests ice cream flavors based on order history.
 * - FlavorSuggestionInput - The input type for the suggestFlavor function.
 * - FlavorSuggestionOutput - The return type for the suggestFlavor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FlavorSuggestionInputSchema = z.object({
  orderHistory: z.string().describe('The user order history as a JSON string.'),
});

export type FlavorSuggestionInput = z.infer<typeof FlavorSuggestionInputSchema>;

const FlavorSuggestionOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('An array of ice cream flavor suggestions.'),
});

export type FlavorSuggestionOutput = z.infer<typeof FlavorSuggestionOutputSchema>;

export async function suggestFlavor(input: FlavorSuggestionInput): Promise<FlavorSuggestionOutput> {
  return flavorSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'flavorSuggestionPrompt',
  input: {schema: FlavorSuggestionInputSchema},
  output: {schema: FlavorSuggestionOutputSchema},
  prompt: `You are an ice cream flavor expert. Based on the user's past order history, suggest new flavors they might enjoy. The order history is provided as a JSON string.\n\nOrder History: {{{orderHistory}}}\n\nSuggestions:`,
});

const flavorSuggestionFlow = ai.defineFlow(
  {
    name: 'flavorSuggestionFlow',
    inputSchema: FlavorSuggestionInputSchema,
    outputSchema: FlavorSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
