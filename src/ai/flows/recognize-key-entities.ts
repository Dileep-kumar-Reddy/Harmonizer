//Recognizes key entities from uploaded documents.

'use server';

/**
 * @fileOverview Key entity recognition flow.
 *
 * - recognizeKeyEntities - A function that handles the key entity recognition process.
 * - RecognizeKeyEntitiesInput - The input type for the recognizeKeyEntities function.
 * - RecognizeKeyEntitiesOutput - The return type for the recognizeKeyEntities function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecognizeKeyEntitiesInputSchema = z.object({
  documentText: z.string().describe('The text content of the document.'),
});
export type RecognizeKeyEntitiesInput = z.infer<
  typeof RecognizeKeyEntitiesInputSchema
>;

const RecognizeKeyEntitiesOutputSchema = z.object({
  entities: z
    .array(z.object({
      type: z.string().describe('The type of entity (e.g., person, organization, date, amount).'),
      text: z.string().describe('The text of the entity.'),
    }))
    .describe('A list of key entities recognized in the document.'),
});
export type RecognizeKeyEntitiesOutput = z.infer<
  typeof RecognizeKeyEntitiesOutputSchema
>;

export async function recognizeKeyEntities(
  input: RecognizeKeyEntitiesInput
): Promise<RecognizeKeyEntitiesOutput> {
  return recognizeKeyEntitiesFlow(input);
}

const recognizeKeyEntitiesPrompt = ai.definePrompt({
  name: 'recognizeKeyEntitiesPrompt',
  input: {schema: RecognizeKeyEntitiesInputSchema},
  output: {schema: RecognizeKeyEntitiesOutputSchema},
  prompt: `You are an expert in natural language processing.
Your task is to identify and extract key entities from the given document text.

Extract entities such as people, organizations, dates, and amounts.

Document Text: {{{documentText}}}

Entities (JSON format):`,
});

const recognizeKeyEntitiesFlow = ai.defineFlow(
  {
    name: 'recognizeKeyEntitiesFlow',
    inputSchema: RecognizeKeyEntitiesInputSchema,
    outputSchema: RecognizeKeyEntitiesOutputSchema,
  },
  async input => {
    const {output} = await recognizeKeyEntitiesPrompt(input);
    return output!;
  }
);
