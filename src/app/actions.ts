'use server';

import { identifyAndHighlightConflicts, IdentifyAndHighlightConflictsOutput } from '@/ai/flows/identify-and-highlight-conflicts';
import { z } from 'zod';

const schema = z.object({
  doc1: z.string().min(1, 'Document 1 cannot be empty.'),
  doc2: z.string().min(1, 'Document 2 cannot be empty.'),
});

export type AnalysisState = {
  result?: IdentifyAndHighlightConflictsOutput;
  error?: string;
  success: boolean;
};

export async function analyzeDocuments(
  prevState: AnalysisState,
  formData: FormData
): Promise<AnalysisState> {
  const validatedFields = schema.safeParse({
    doc1: formData.get('doc1'),
    doc2: formData.get('doc2'),
  });

  if (!validatedFields.success) {
    const errors = validatedFields.error.flatten().fieldErrors;
    return {
      error: errors.doc1?.[0] || errors.doc2?.[0] || "Invalid input.",
      success: false,
    };
  }

  const { doc1, doc2 } = validatedFields.data;

  try {
    const result = await identifyAndHighlightConflicts({
      document1: doc1,
      document2: doc2,
    });
    // Ensure conflicts is always an array
    if (!result.conflicts) {
        result.conflicts = [];
    }
    return { result, success: true };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to analyze documents due to an unexpected error. Please try again.', success: false };
  }
}
