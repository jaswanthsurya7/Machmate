'use server';

/**
 * @fileOverview This file defines a Genkit flow to provide company insights about MachDatum.
 *
 * - getCompanyInsights -  A function that gets the company insights.
 * - CompanyInsightsInput - The input type for the getCompanyInsights function.
 * - CompanyInsightsOutput - The output type for the getCompanyInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CompanyInsightsInputSchema = z.object({
  websiteContent: z.string().describe('The content of the MachDatum website.'),
});
export type CompanyInsightsInput = z.infer<typeof CompanyInsightsInputSchema>;

const CompanyInsightsOutputSchema = z.object({
  summary: z.string().describe('A summary of MachDatum\'s key insights and main purpose.'),
});
export type CompanyInsightsOutput = z.infer<typeof CompanyInsightsOutputSchema>;

export async function getCompanyInsights(input: CompanyInsightsInput): Promise<CompanyInsightsOutput> {
  return companyInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'companyInsightsPrompt',
  input: {schema: CompanyInsightsInputSchema},
  output: {schema: CompanyInsightsOutputSchema},
  prompt: `You are an AI expert on company insights. Analyze the following website content of MachDatum and provide a concise summary of their key insights and main purpose.\n\nWebsite Content: {{{websiteContent}}}`,
});

const companyInsightsFlow = ai.defineFlow(
  {
    name: 'companyInsightsFlow',
    inputSchema: CompanyInsightsInputSchema,
    outputSchema: CompanyInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
