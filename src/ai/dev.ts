import { config } from 'dotenv';
config();

import '@/ai/flows/identify-and-highlight-conflicts.ts';
import '@/ai/flows/recognize-key-entities.ts';
import '@/ai/flows/summarize-detected-conflicts.ts';