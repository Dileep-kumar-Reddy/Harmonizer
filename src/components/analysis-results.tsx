'use client';

import type { IdentifyAndHighlightConflictsOutput } from '@/ai/flows/identify-and-highlight-conflicts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { HighlightedDocument } from './highlighted-document';

interface AnalysisResultsProps {
  result: IdentifyAndHighlightConflictsOutput;
  originalDocs: {
    doc1: string;
    doc2: string;
  };
}

export function AnalysisResults({ result, originalDocs }: AnalysisResultsProps) {
  const { conflicts, summary } = result;

  return (
    <div className="space-y-8">
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Analysis Summary</CardTitle>
          <CardDescription>An AI-generated summary of the detected conflicts.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-foreground/90">{summary}</p>
        </CardContent>
      </Card>

      {conflicts && conflicts.length > 0 && (
         <Card>
         <CardHeader>
           <CardTitle className="font-headline text-2xl">Conflict Details</CardTitle>
           <CardDescription>A detailed list of all discrepancies found between the documents.</CardDescription>
         </CardHeader>
         <CardContent>
           <div className="overflow-x-auto">
             <Table>
               <TableHeader>
                 <TableRow>
                   <TableHead className="w-[150px]">Entity</TableHead>
                   <TableHead>Value in Document 1</TableHead>
                   <TableHead>Value in Document 2</TableHead>
                   <TableHead className="hidden md:table-cell">Reason</TableHead>
                 </TableRow>
               </TableHeader>
               <TableBody>
                 {conflicts.map((conflict, index) => (
                   <TableRow key={index}>
                     <TableCell className="font-medium">{conflict.entity}</TableCell>
                     <TableCell>
                        <mark className="bg-accent/30 text-accent-foreground rounded px-1">{conflict.document1Value}</mark>
                     </TableCell>
                     <TableCell>
                        <mark className="bg-accent/30 text-accent-foreground rounded px-1">{conflict.document2Value}</mark>
                     </TableCell>
                     <TableCell className="hidden md:table-cell">{conflict.reason}</TableCell>
                   </TableRow>
                 ))}
               </TableBody>
             </Table>
           </div>
         </CardContent>
       </Card>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <HighlightedDocument
          title="Document 1"
          text={originalDocs.doc1}
          highlights={conflicts?.map(c => c.document1Value) || []}
        />
        <HighlightedDocument
          title="Document 2"
          text={originalDocs.doc2}
          highlights={conflicts?.map(c => c.document2Value) || []}
        />
      </div>
    </div>
  );
}
