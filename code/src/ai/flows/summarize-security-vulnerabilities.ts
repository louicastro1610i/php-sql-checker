'use server';
/**
 * @fileOverview Summarizes security vulnerabilities found in code.
 *
 * - summarizeSecurityVulnerabilities - A function that summarizes security vulnerabilities.
 * - SummarizeSecurityVulnerabilitiesInput - The input type for the summarizeSecurityVulnerabilities function.
 * - SummarizeSecurityVulnerabilitiesOutput - The return type for the summarizeSecurityVulnerabilities function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeSecurityVulnerabilitiesInputSchema = z.object({
  vulnerabilities: z
    .string()
    .describe(
      'A detailed list of security vulnerabilities found in the codebase.'
    ),
});
export type SummarizeSecurityVulnerabilitiesInput = z.infer<
  typeof SummarizeSecurityVulnerabilitiesInputSchema
>;

const SummarizeSecurityVulnerabilitiesOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the security vulnerabilities, highlighting the most critical issues and potential impact.'
    ),
});
export type SummarizeSecurityVulnerabilitiesOutput = z.infer<
  typeof SummarizeSecurityVulnerabilitiesOutputSchema
>;

export async function summarizeSecurityVulnerabilities(
  input: SummarizeSecurityVulnerabilitiesInput
): Promise<SummarizeSecurityVulnerabilitiesOutput> {
  return summarizeSecurityVulnerabilitiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeSecurityVulnerabilitiesPrompt',
  input: {schema: SummarizeSecurityVulnerabilitiesInputSchema},
  output: {schema: SummarizeSecurityVulnerabilitiesOutputSchema},
  prompt: `You are a security expert tasked with summarizing security vulnerabilities in a codebase.

  Given the following list of vulnerabilities, provide a concise summary highlighting the most critical issues and potential impact.

Vulnerabilities:
{{{vulnerabilities}}}

Summary: `,
});

const summarizeSecurityVulnerabilitiesFlow = ai.defineFlow(
  {
    name: 'summarizeSecurityVulnerabilitiesFlow',
    inputSchema: SummarizeSecurityVulnerabilitiesInputSchema,
    outputSchema: SummarizeSecurityVulnerabilitiesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
