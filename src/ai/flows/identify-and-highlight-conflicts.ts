'use server';

/**
 * @fileOverview Flow for identifying and highlighting conflicting information between two documents.
 *
 * - identifyAndHighlightConflicts - A function that takes two documents and identifies conflicts.
 * - IdentifyAndHighlightConflictsInput - The input type for the identifyAndHighlightConflicts function.
 * - IdentifyAndHighlightConflictsOutput - The return type for the identifyAndHighlightConflicts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyAndHighlightConflictsInputSchema = z.object({
  document1: z.string().describe('The text content of the first document.'),
  document2: z.string().describe('The text content of the second document.'),
});
export type IdentifyAndHighlightConflictsInput = z.infer<typeof IdentifyAndHighlightConflictsInputSchema>;

const Conflict = z.object({
  entity: z.string().describe('The entity where conflict is detected (e.g., date, amount, location).'),
  document1Value: z.string().describe('The value of the entity in the first document.'),
  document2Value: z.string().describe('The value of the entity in the second document.'),
  reason: z.string().describe('The reason for the conflict.'),
});

const IdentifyAndHighlightConflictsOutputSchema = z.object({
  conflicts: z.array(Conflict).describe('An array of conflicts identified between the two documents.'),
  summary: z.string().describe('A summary of the conflicts identified.'),
});
export type IdentifyAndHighlightConflictsOutput = z.infer<typeof IdentifyAndHighlightConflictsOutputSchema>;

export async function identifyAndHighlightConflicts(input: IdentifyAndHighlightConflictsInput): Promise<IdentifyAndHighlightConflictsOutput> {
  return identifyAndHighlightConflictsFlow(input);
}

const identifyAndHighlightConflictsPrompt = ai.definePrompt({
  name: 'identifyAndHighlightConflictsPrompt',
  input: {schema: IdentifyAndHighlightConflictsInputSchema},
  output: {schema: IdentifyAndHighlightConflictsOutputSchema},
  prompt: `You are an expert in identifying conflicting information between two documents.

  Analyze the two documents provided and identify any conflicts in entities such as dates, amounts, locations, or any other relevant information.
  Explain the reason for each conflict and provide a summary of all the conflicts found.

  Document 1:
  {{document1}}

  Document 2:
  {{document2}}`,
});

const identifyAndHighlightConflictsFlow = ai.defineFlow(
  {
    name: 'identifyAndHighlightConflictsFlow',
    inputSchema: IdentifyAndHighlightConflictsInputSchema,
    outputSchema: IdentifyAndHighlightConflictsOutputSchema,
  },
  async input => {
    const {output} = await identifyAndHighlightConflictsPrompt(input);
    return output!;
  }
);
