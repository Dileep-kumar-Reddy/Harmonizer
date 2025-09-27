'use server';

/**
 * @fileOverview Summarizes detected conflicts between two documents.
 *
 * - summarizeDetectedConflicts - A function that takes two documents and a list of detected conflicts, and returns a summary of the conflicts.
 * - SummarizeDetectedConflictsInput - The input type for the summarizeDetectedConflicts function.
 * - SummarizeDetectedConflictsOutput - The return type for the summarizeDetectedConflicts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeDetectedConflictsInputSchema = z.object({
  document1: z.string().describe('The text content of the first document.'),
  document2: z.string().describe('The text content of the second document.'),
  conflicts: z.array(z.string()).describe('A list of detected conflicts between the two documents.'),
});
export type SummarizeDetectedConflictsInput = z.infer<typeof SummarizeDetectedConflictsInputSchema>;

const SummarizeDetectedConflictsOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the detected conflicts.'),
});
export type SummarizeDetectedConflictsOutput = z.infer<typeof SummarizeDetectedConflictsOutputSchema>;

export async function summarizeDetectedConflicts(input: SummarizeDetectedConflictsInput): Promise<SummarizeDetectedConflictsOutput> {
  return summarizeDetectedConflictsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeDetectedConflictsPrompt',
  input: {schema: SummarizeDetectedConflictsInputSchema},
  output: {schema: SummarizeDetectedConflictsOutputSchema},
  prompt: `You are an expert at summarizing conflicts between two documents.  You will be given two documents, and a list of conflicts between them.
Your job is to create a concise summary of the conflicts.

Document 1:
{{document1}}

Document 2:
{{document2}}

Conflicts:
{{#each conflicts}}- {{{this}}}
{{/each}}
`,
});

const summarizeDetectedConflictsFlow = ai.defineFlow(
  {
    name: 'summarizeDetectedConflictsFlow',
    inputSchema: SummarizeDetectedConflictsInputSchema,
    outputSchema: SummarizeDetectedConflictsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
