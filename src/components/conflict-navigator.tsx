'use client';

import { useEffect, useState, useTransition } from 'react';
import { useFormState } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { analyzeDocuments, type AnalysisState } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { sampleDoc1, sampleDoc2 } from '@/lib/sample-data';
import { Form } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Sparkles, Loader2 } from 'lucide-react';
import { DocumentInputCard } from './document-input-card';
import { ResultsPlaceholder } from './results-placeholder';
import { ResultsLoading } from './results-loading';
import { AnalysisResults } from './analysis-results';

const FormSchema = z.object({
  doc1: z.string().min(10, { message: 'Document 1 must be at least 10 characters.' }),
  doc2: z.string().min(10, { message: 'Document 2 must be at least 10 characters.' }),
});

type FormData = z.infer<typeof FormSchema>;

export function ConflictNavigator() {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const [state, formAction] = useFormState(analyzeDocuments, { success: false });

  const [analyzedDocs, setAnalyzedDocs] = useState<FormData | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      doc1: '',
      doc2: '',
    },
  });

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Analysis Error',
        description: state.error,
      });
    }
    if (state.success) {
      toast({
        title: 'Analysis Complete',
        description: 'Conflicts have been identified and highlighted.',
      });
    }
  }, [state, toast]);

  const handleFormSubmit = (data: FormData) => {
    startTransition(() => {
      setAnalyzedDocs(data);
      const formData = new FormData();
      formData.append('doc1', data.doc1);
      formData.append('doc2', data.doc2);
      formAction(formData);
    });
  };

  const handleLoadSampleData = () => {
    form.setValue('doc1', sampleDoc1);
    form.setValue('doc2', sampleDoc2);
    toast({
      title: 'Sample Data Loaded',
      description: 'The sample documents are ready for analysis.',
    });
  };

  return (
    <div className="mx-auto w-full max-w-7xl">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <DocumentInputCard control={form.control} name="doc1" title="Document 1" />
            <DocumentInputCard control={form.control} name="doc2" title="Document 2" />
          </div>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button type="submit" disabled={isPending} size="lg" className="w-full sm:w-auto">
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                'Analyze Documents'
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handleLoadSampleData}
              className="w-full sm:w-auto"
            >
              <Sparkles className="mr-2 h-4 w-4" />
              Load Sample Data
            </Button>
          </div>
        </form>
      </Form>

      <div className="mt-8">
        {isPending ? (
          <ResultsLoading />
        ) : state.success && state.result && analyzedDocs ? (
          <AnalysisResults result={state.result} originalDocs={analyzedDocs} />
        ) : (
          <ResultsPlaceholder />
        )}
      </div>
    </div>
  );
}
