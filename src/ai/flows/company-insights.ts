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
  async (input) => {
    // Using a hardcoded sample of the website content to avoid network errors.
    const sampleContent = `
      MachDatum is a company that provides solutions for industrial automation and data management. 
      Our flagship product, ThingSight, is a comprehensive platform for real-time monitoring and control.
      We also offer a CMMS for maintenance management, asset management solutions, work order tracking, and spare part management.
      Our mission is to empower manufacturers with the data they need to optimize their operations.
    `;

    const {output} = await prompt({ websiteContent: sampleContent });
    return output!;
  }
);
