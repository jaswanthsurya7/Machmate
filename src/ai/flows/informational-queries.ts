'use server';

/**
 * @fileOverview A chatbot flow that provides information about MachDatum Pvt. Ltd.
 *
 * - getMachDatumInfo - A function that handles the chatbot's responses to user queries.
 * - GetMachDatumInfoInput - The input type for the getMachDatumInfo function.
 * - GetMachDatumInfoOutput - The return type for the getMachDatumInfo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {getWebsiteContent} from '@/services/website-service';

const GetMachDatumInfoInputSchema = z.object({
  query: z.string().describe('The user query about MachDatum.'),
});
export type GetMachDatumInfoInput = z.infer<typeof GetMachDatumInfoInputSchema>;

const GetMachDatumInfoOutputSchema = z.object({
  response: z.string().describe('The chatbot response to the user query.'),
});
export type GetMachDatumInfoOutput = z.infer<typeof GetMachDatumInfoOutputSchema>;

export async function getMachDatumInfo(input: GetMachDatumInfoInput): Promise<GetMachDatumInfoOutput> {
  return getMachDatumInfoFlow(input);
}

const prompt = ai.definePrompt({
  name: 'machDatumInfoPrompt',
  input: {schema: z.object({ query: z.string(), websiteContent: z.string() })},
  output: {schema: GetMachDatumInfoOutputSchema},
  prompt: `You are a chatbot named MachMate, designed to provide information about MachDatum Pvt. Ltd. from the content of their website.
  Here is the information from the website:
  {{{websiteContent}}}

  Respond to the following user query based on the information provided:
  {{query}}

  Keep your responses conversational and friendly.
  If the requested information is not found on the website, respond politely that you do not have the information.  Do not make up any information.
  `,
});

const getMachDatumInfoFlow = ai.defineFlow(
  {
    name: 'getMachDatumInfoFlow',
    inputSchema: GetMachDatumInfoInputSchema,
    outputSchema: GetMachDatumInfoOutputSchema,
  },
  async input => {
    const urls = [
      'https://www.machdatum.com/',
      'https://www.machdatum.com/thingsight',
      'https://www.machdatum.com/cmms',
      'https://www.machdatum.com/asset-management',
      'https://www.machdatum.com/work-order-management',
      'https://www.machdatum.com/spare-part-management',
    ];

    const contentPromises = urls.map(url => getWebsiteContent(url));
    const allContent = await Promise.all(contentPromises);
    const websiteContent = allContent.join('\n\n');
    
    const {output} = await prompt({
      ...input,
      websiteContent,
    });
    return output!;
  }
);
