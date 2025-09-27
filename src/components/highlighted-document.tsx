'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

interface HighlightedDocumentProps {
  title: string;
  text: string;
  highlights: string[];
}

function escapeRegExp(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function HighlightedDocument({ title, text, highlights }: HighlightedDocumentProps) {
  const getHighlightedText = () => {
    const uniqueHighlights = [...new Set(highlights.filter(h => h && h.trim() !== ''))];
    if (uniqueHighlights.length === 0) {
      return text;
    }
    
    const regex = new RegExp(`(${uniqueHighlights.map(escapeRegExp).join('|')})`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, i) =>
      uniqueHighlights.some(h => h.toLowerCase() === part.toLowerCase()) ? (
        <mark key={i} className="bg-accent/30 text-accent-foreground rounded px-1 py-0.5">
          {part}
        </mark>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      )
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px] w-full rounded-md border p-4">
          <p className="text-sm whitespace-pre-wrap">{getHighlightedText()}</p>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
