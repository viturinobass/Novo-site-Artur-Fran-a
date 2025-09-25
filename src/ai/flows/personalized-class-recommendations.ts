// src/ai/flows/personalized-class-recommendations.ts
'use server';

/**
 * @fileOverview Personalized class recommendations for yoga students.
 *
 * This file defines a Genkit flow that recommends recorded classes and content to students
 * based on their interests and past activity.
 *
 * @exports personalizedClassRecommendations - The main function to get class recommendations.
 * @exports PersonalizedClassRecommendationsInput - The input type for the function.
 * @exports PersonalizedClassRecommendationsOutput - The output type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedClassRecommendationsInputSchema = z.object({
  studentId: z.string().describe('The ID of the student.'),
  interests: z
    .string()
    .describe(
      'A comma-separated list of the student\'s interests (e.g., meditation, ashtanga, beginners).'
    ),
  pastActivity: z
    .string()
    .describe(
      'A description of the student\'s past activity (e.g., classes taken, content viewed).'
    ),
});
export type PersonalizedClassRecommendationsInput = z.infer<
  typeof PersonalizedClassRecommendationsInputSchema
>;

const RecommendedClassSchema = z.object({
  classId: z.string().describe('The ID of the recommended class.'),
  title: z.string().describe('The title of the recommended class.'),
  description: z.string().describe('A short description of the class.'),
  url: z.string().url().describe('The URL of the class.'),
  reason: z
    .string()
    .describe('The reason why this class was recommended to the student.'),
});

const PersonalizedClassRecommendationsOutputSchema = z.object({
  recommendations: z.array(RecommendedClassSchema).describe('A list of class recommendations.'),
});
export type PersonalizedClassRecommendationsOutput = z.infer<
  typeof PersonalizedClassRecommendationsOutputSchema
>;

export async function personalizedClassRecommendations(
  input: PersonalizedClassRecommendationsInput
): Promise<PersonalizedClassRecommendationsOutput> {
  return personalizedClassRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedClassRecommendationsPrompt',
  input: {schema: PersonalizedClassRecommendationsInputSchema},
  output: {schema: PersonalizedClassRecommendationsOutputSchema},
  prompt: `You are a yoga class recommendation expert. Given a student's interests and past activity, you will recommend yoga classes that they might enjoy.

Student ID: {{{studentId}}}
Interests: {{{interests}}}
Past Activity: {{{pastActivity}}}

Recommend classes that align with the student's interests and past activity. Provide a reason for each recommendation.

Format your response as a JSON object with a "recommendations" array. Each object in the array should have "classId", "title", "description", "url", and  "reason" fields describing the recommended class.
`,
});

const personalizedClassRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedClassRecommendationsFlow',
    inputSchema: PersonalizedClassRecommendationsInputSchema,
    outputSchema: PersonalizedClassRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
