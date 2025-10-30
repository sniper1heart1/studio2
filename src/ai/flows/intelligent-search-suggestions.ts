'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing intelligent search suggestions.
 *
 * The flow takes a search query as input and returns a list of suggested search terms.
 * It uses a language model to generate relevant and helpful suggestions based on the input query.
 *
 * @interface IntelligentSearchSuggestionsInput - The input type for the intelligentSearchSuggestions function.
 * @interface IntelligentSearchSuggestionsOutput - The output type for the intelligentSearchSuggestions function.
 * @function intelligentSearchSuggestions - A function that takes a search query and returns a list of intelligent search suggestions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentSearchSuggestionsInputSchema = z.object({
  query: z.string().describe('The user search query.'),
});

export type IntelligentSearchSuggestionsInput = z.infer<
  typeof IntelligentSearchSuggestionsInputSchema
>;

const IntelligentSearchSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('A list of suggested search terms.'),
});

export type IntelligentSearchSuggestionsOutput = z.infer<
  typeof IntelligentSearchSuggestionsOutputSchema
>;

export async function intelligentSearchSuggestions(
  input: IntelligentSearchSuggestionsInput
): Promise<IntelligentSearchSuggestionsOutput> {
  return intelligentSearchSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentSearchSuggestionsPrompt',
  input: {schema: IntelligentSearchSuggestionsInputSchema},
  output: {schema: IntelligentSearchSuggestionsOutputSchema},
  prompt: `You are an e-commerce search assistant. Generate search suggestions for the user query:

  Query: {{{query}}}

  Return a JSON array of strings.  Each element of the array is a suggested search term.  Return ONLY the JSON.  Don't include any other text.  The JSON must be valid and parsable.`,
});

const intelligentSearchSuggestionsFlow = ai.defineFlow(
  {
    name: 'intelligentSearchSuggestionsFlow',
    inputSchema: IntelligentSearchSuggestionsInputSchema,
    outputSchema: IntelligentSearchSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
