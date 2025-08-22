'use server';

/**
 * @fileOverview A currency conversion AI agent.
 *
 * - convertCurrency - A function that handles the currency conversion process.
 * - CurrencyConversionInput - The input type for the convertCurrency function.
 * - CurrencyConversionOutput - The return type for the convertCurrency function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CurrencyConversionInputSchema = z.object({
  amount: z.number().describe('The amount in USD to convert.'),
});

export type CurrencyConversionInput = z.infer<typeof CurrencyConversionInputSchema>;

const CurrencyConversionOutputSchema = z.object({
  inr: z.number().describe('The converted amount in INR.'),
});

export type CurrencyConversionOutput = z.infer<typeof CurrencyConversionOutputSchema>;

// Mock conversion rate, in a real app this would call an API.
const USD_TO_INR_RATE = 83.50;

const getConversionRateTool = ai.defineTool(
    {
      name: 'getConversionRate',
      description: 'Get the current conversion rate from USD to INR.',
      inputSchema: z.object({ from: z.string(), to: z.string() }),
      outputSchema: z.number(),
    },
    async ({ from, to }) => {
        if (from === 'USD' && to === 'INR') {
            return USD_TO_INR_RATE;
        }
        throw new Error('Conversion not supported');
    }
);


export async function convertCurrency(input: CurrencyConversionInput): Promise<CurrencyConversionOutput> {
  return currencyConversionFlow(input);
}

const currencyConversionFlow = ai.defineFlow(
  {
    name: 'currencyConversionFlow',
    inputSchema: CurrencyConversionInputSchema,
    outputSchema: CurrencyConversionOutputSchema,
  },
  async (input) => {
    const rate = await getConversionRateTool({from: 'USD', to: 'INR'});
    return {
      inr: input.amount * rate,
    };
  }
);
