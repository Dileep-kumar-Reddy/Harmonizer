import { FileText } from 'lucide-react';

export function ResultsPlaceholder() {
  return (
    <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm mt-4 py-24">
      <div className="flex flex-col items-center gap-2 text-center">
        <FileText className="h-12 w-12 text-muted-foreground" />
        <h3 className="text-2xl font-bold tracking-tight font-headline">
          Ready to find conflicts?
        </h3>
        <p className="text-sm text-muted-foreground">
          Paste your documents in the text areas above or load a sample to get started.
        </p>
      </div>
    </div>
  );
}
