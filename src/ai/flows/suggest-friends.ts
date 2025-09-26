'use server';

/**
 * @fileOverview AI-powered friend suggestion flow.
 *
 * - suggestFriends - A function that suggests friends based on existing contacts and mutual connections.
 * - SuggestFriendsInput - The input type for the suggestFriends function.
 * - SuggestFriendsOutput - The return type for the suggestFriends function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestFriendsInputSchema = z.object({
  userContacts: z
    .array(z.string())
    .describe('A list of the user contacts (names, emails, or phone numbers).'),
  mutualConnections: z
    .array(z.string())
    .describe('A list of names that are mutual connections with the user.'),
});
export type SuggestFriendsInput = z.infer<typeof SuggestFriendsInputSchema>;

const SuggestFriendsOutputSchema = z.object({
  suggestedFriends: z
    .array(z.string())
    .describe('A list of suggested friends based on contacts and mutual connections.'),
});
export type SuggestFriendsOutput = z.infer<typeof SuggestFriendsOutputSchema>;

export async function suggestFriends(input: SuggestFriendsInput): Promise<SuggestFriendsOutput> {
  return suggestFriendsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestFriendsPrompt',
  input: {schema: SuggestFriendsInputSchema},
  output: {schema: SuggestFriendsOutputSchema},
  prompt: `You are a social media assistant. Your goal is to suggest potential friends to the user based on their contacts and mutual connections.

  Suggest at least 3 friends, but feel free to suggest more if you can.

  Here are the user's contacts:
  {{#each userContacts}}- {{this}}\n{{/each}}

  Here are the user's mutual connections:
  {{#each mutualConnections}}- {{this}}\n{{/each}}

  Suggest friends that are likely to be a good match for the user.
  `,
});

const suggestFriendsFlow = ai.defineFlow(
  {
    name: 'suggestFriendsFlow',
    inputSchema: SuggestFriendsInputSchema,
    outputSchema: SuggestFriendsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
