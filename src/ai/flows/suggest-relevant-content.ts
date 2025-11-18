'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting relevant content (resources, events, discussions) to users
 *  based on their profile and activity.
 *
 * - suggestRelevantContent - A function that suggests relevant content to users.
 * - SuggestRelevantContentInput - The input type for the suggestRelevantContent function.
 * - SuggestRelevantContentOutput - The return type for the suggestRelevantContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRelevantContentInputSchema = z.object({
  userProfile: z
    .string()
    .describe('The user profile, including interests, skills, and contact information.'),
  userActivity: z
    .string()
    .describe('The user activity, including resources viewed, events attended, and discussions participated in.'),
  availableResources: z.string().describe('A list of available resources in the community.'),
  availableEvents: z.string().describe('A list of available events in the community.'),
  availableDiscussions: z
    .string()
    .describe('A list of available discussions in the community.'),
});
export type SuggestRelevantContentInput = z.infer<typeof SuggestRelevantContentInputSchema>;

const SuggestRelevantContentOutputSchema = z.object({
  suggestedResources: z
    .string()
    .describe('A list of suggested resources relevant to the user.'),
  suggestedEvents: z.string().describe('A list of suggested events relevant to the user.'),
  suggestedDiscussions: z
    .string()
    .describe('A list of suggested discussions relevant to the user.'),
});
export type SuggestRelevantContentOutput = z.infer<typeof SuggestRelevantContentOutputSchema>;

export async function suggestRelevantContent(
  input: SuggestRelevantContentInput
): Promise<SuggestRelevantContentOutput> {
  return suggestRelevantContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRelevantContentPrompt',
  input: {schema: SuggestRelevantContentInputSchema},
  output: {schema: SuggestRelevantContentOutputSchema},
  prompt: `You are an AI assistant designed to suggest relevant content to users in a community hub.

  Based on the user's profile, activity, and available content, provide suggestions for resources, events, and discussions that the user might find interesting.

  User Profile: {{{userProfile}}}
  User Activity: {{{userActivity}}}
  Available Resources: {{{availableResources}}}
  Available Events: {{{availableEvents}}}
  Available Discussions: {{{availableDiscussions}}}

  Suggestions should be tailored to the user's interests and aim to increase engagement with the community.

  Format the output as follows:
  Suggested Resources: [resource1, resource2, ...]
  Suggested Events: [event1, event2, ...]
  Suggested Discussions: [discussion1, discussion2, ...]
  `,
});

const suggestRelevantContentFlow = ai.defineFlow(
  {
    name: 'suggestRelevantContentFlow',
    inputSchema: SuggestRelevantContentInputSchema,
    outputSchema: SuggestRelevantContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
