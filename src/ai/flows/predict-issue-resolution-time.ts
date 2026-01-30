'use server';

/**
 * @fileOverview Predicts if an issue will likely exceed its resolution time based on the issue description and assigned administrator's workload.
 *
 * - predictIssueResolutionTime - A function that handles the issue resolution time prediction process.
 * - PredictIssueResolutionTimeInput - The input type for the predictIssueResolutionTime function.
 * - PredictIssueResolutionTimeOutput - The return type for the predictIssueResolutionTime function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictIssueResolutionTimeInputSchema = z.object({
  issueDescription: z
    .string()
    .describe('The description of the issue.'),
  administratorWorkload: z
    .string()
    .describe("The current workload of the assigned administrator. Include details such as the number of active issues assigned, their due dates, and the administrator's capacity."),
  timeToResolution: z
    .string()
    .describe('The time period in which the issue will be fixed'),
});
export type PredictIssueResolutionTimeInput = z.infer<typeof PredictIssueResolutionTimeInputSchema>;

const PredictIssueResolutionTimeOutputSchema = z.object({
  willExceedResolutionTime: z.boolean().describe('Whether or not the issue will likely exceed its resolution time.'),
  reason: z.string().describe('The reason for the prediction.'),
});
export type PredictIssueResolutionTimeOutput = z.infer<typeof PredictIssueResolutionTimeOutputSchema>;

export async function predictIssueResolutionTime(input: PredictIssueResolutionTimeInput): Promise<PredictIssueResolutionTimeOutput> {
  return predictIssueResolutionTimeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictIssueResolutionTimePrompt',
  input: {schema: PredictIssueResolutionTimeInputSchema},
  output: {schema: PredictIssueResolutionTimeOutputSchema},
  prompt: `You are an expert in project management and risk assessment. Your task is to predict whether an issue will likely exceed its resolution time based on the provided issue description, the workload of the assigned administrator, and the time to resolution.

Issue Description: {{{issueDescription}}}
Administrator Workload: {{{administratorWorkload}}}
Time to Resolution: {{{timeToResolution}}}

Based on this information, determine if the issue will likely exceed its resolution time. Provide a boolean value for willExceedResolutionTime (true if it will exceed, false if it will not), and provide a brief explanation for your reasoning in the reason field.
`,
});

const predictIssueResolutionTimeFlow = ai.defineFlow(
  {
    name: 'predictIssueResolutionTimeFlow',
    inputSchema: PredictIssueResolutionTimeInputSchema,
    outputSchema: PredictIssueResolutionTimeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
