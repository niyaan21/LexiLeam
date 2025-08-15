'use server';

/**
 * @fileOverview A flow to generate a new word that hasn't been used before.
 *
 * - generateNoRepeatWord - A function that handles the word generation process.
 * - NoRepeatWordInput - The input type for the generateNoRepeatWord function.
 * - NoRepeatWordOutput - The return type for the generateNoRepeatWord function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NoRepeatWordInputSchema = z.object({
  difficulty: z
    .enum(['Easy', 'Medium', 'Hard'])
    .describe('The difficulty level of the word.'),
  usedWords: z.array(z.string()).optional().describe('List of already used words, to avoid repetitions')
});
export type NoRepeatWordInput = z.infer<typeof NoRepeatWordInputSchema>;

const NoRepeatWordOutputSchema = z.object({
  word: z.string().describe('The word of the day.'),
  partOfSpeech: z.string().describe('The part of speech of the word.'),
  definition: z.string().describe('The definition of the word.'),
  exampleSentence: z.string().describe('An example sentence using the word.'),
});
export type NoRepeatWordOutput = z.infer<typeof NoRepeatWordOutputSchema>;

export async function generateNoRepeatWord(input: NoRepeatWordInput): Promise<NoRepeatWordOutput> {
  return noRepeatWordFlow(input);
}

const prompt = ai.definePrompt({
  name: 'noRepeatWordPrompt',
  input: {schema: NoRepeatWordInputSchema},
  output: {schema: NoRepeatWordOutputSchema},
  prompt: `You are a vocabulary expert. Generate a new vocabulary word, its part of speech, definition, and an example sentence for the given difficulty level. Ensure the word is not in the list of used words.

Difficulty Level: {{{difficulty}}}
Used Words: {{#each usedWords}}{{{this}}}, {{/each}}

Word:`, // The prompt should request a vocabulary word, its part of speech, definition, and an example sentence
});

const noRepeatWordFlow = ai.defineFlow(
  {
    name: 'noRepeatWordFlow',
    inputSchema: NoRepeatWordInputSchema,
    outputSchema: NoRepeatWordOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
