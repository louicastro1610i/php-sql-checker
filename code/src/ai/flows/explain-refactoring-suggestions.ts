'use server';

/**
 * @fileOverview Explains refactoring suggestions in plain language for better understanding.
 *
 * - explainRefactoringSuggestions - A function that explains refactoring suggestions.
 * - ExplainRefactoringSuggestionsInput - The input type for the explainRefactoringSuggestions function.
 * - ExplainRefactoringSuggestionsOutput - The return type for the explainRefactoringSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainRefactoringSuggestionsInputSchema = z.object({
  code: z.string().describe('The code snippet to be refactored.'),
  suggestions: z.string().describe('The refactoring suggestions.'),
});
export type ExplainRefactoringSuggestionsInput = z.infer<
  typeof ExplainRefactoringSuggestionsInputSchema
>;

const ExplainRefactoringSuggestionsOutputSchema = z.object({
  explanation: z
    .string()
    .describe('The explanation of the refactoring suggestions.'),
});
export type ExplainRefactoringSuggestionsOutput = z.infer<
  typeof ExplainRefactoringSuggestionsOutputSchema
>;

export async function explainRefactoringSuggestions(
  input: ExplainRefactoringSuggestionsInput
): Promise<ExplainRefactoringSuggestionsOutput> {
  return explainRefactoringSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainRefactoringSuggestionsPrompt',
  input: {schema: ExplainRefactoringSuggestionsInputSchema},
  output: {schema: ExplainRefactoringSuggestionsOutputSchema},
  prompt: `You are an expert software developer. Explain the following refactoring suggestions for the given code in plain language, so that a developer can understand the reasoning behind the changes and learn best practices.\n\nCode:\n\n{{code}}\n\nSuggestions:\n\n{{suggestions}}`,
});

const explainRefactoringSuggestionsFlow = ai.defineFlow(
  {
    name: 'explainRefactoringSuggestionsFlow',
    inputSchema: ExplainRefactoringSuggestionsInputSchema,
    outputSchema: ExplainRefactoringSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
