'use server';

/**
 * @fileOverview This file defines a Genkit flow to generate vocabulary word data
 *  (word, part of speech, definition, example sentence) based on the selected difficulty level.
 *
 * - generateWordData - A function that generates the word data.
 * - GenerateWordDataInput - The input type for the generateWordData function.
 * - GenerateWordDataOutput - The return type for the generateWordData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateWordDataInputSchema = z.object({
  difficulty: z
    .enum(['Easy', 'Medium', 'Hard'])
    .describe('The difficulty level of the word.'),
  usedWords: z
    .array(z.string())
    .optional()
    .describe('An array of words already used for this difficulty level.'),
});
export type GenerateWordDataInput = z.infer<typeof GenerateWordDataInputSchema>;

const GenerateWordDataOutputSchema = z.object({
  word: z.string().describe('The vocabulary word.'),
  partOfSpeech: z.string().describe('The part of speech of the word.'),
  definition: z.string().describe('The definition of the word.'),
  exampleSentence: z.string().describe('An example sentence using the word.'),
});
export type GenerateWordDataOutput = z.infer<typeof GenerateWordDataOutputSchema>;

export async function generateWordData(input: GenerateWordDataInput): Promise<GenerateWordDataOutput> {
  return generateWordDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateWordDataPrompt',
  input: {schema: GenerateWordDataInputSchema},
  output: {schema: GenerateWordDataOutputSchema},
  prompt: `You are a vocabulary word generator. You will provide a vocabulary word,
its part of speech, its definition, and an example sentence using the word,
based on the specified difficulty level. Ensure the word is not in the list of used words.

Difficulty: {{{difficulty}}}
Used Words: {{#if usedWords}}{{{usedWords}}}{{else}}None{{/if}}

Respond in a JSON format.
`,
});

const generateWordDataFlow = ai.defineFlow(
  {
    name: 'generateWordDataFlow',
    inputSchema: GenerateWordDataInputSchema,
    outputSchema: GenerateWordDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
