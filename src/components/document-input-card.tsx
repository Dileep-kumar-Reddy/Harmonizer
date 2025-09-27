'use client';

import type { Control } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';

interface DocumentInputCardProps {
  control: Control<{ doc1: string; doc2: string }>;
  name: 'doc1' | 'doc2';
  title: string;
}

export function DocumentInputCard({ control, name, title }: DocumentInputCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <FormField
          control={control}
          name={name}
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Textarea
                  placeholder={`Paste the content of ${title.toLowerCase()} here...`}
                  className="min-h-[300px] resize-y text-sm"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
}
