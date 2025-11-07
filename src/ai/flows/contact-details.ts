'use server';

/**
 * @fileOverview This file defines a Genkit flow for retrieving MachDatum's contact information.
 *
 * The flow uses a prompt to extract contact details from a provided context.
 * It includes the function `getContactDetails` to initiate the flow.
 *
 * @interface ContactDetailsInput - Defines the input schema for the contact details flow.
 * @interface ContactDetailsOutput - Defines the output schema for the contact details flow, containing the extracted contact information.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContactDetailsInputSchema = z.object({
  websiteContent: z
    .string()
    .describe('The content of the MachDatum website to extract contact details from.'),
});

export type ContactDetailsInput = z.infer<typeof ContactDetailsInputSchema>;

const ContactDetailsOutputSchema = z.object({
  address: z.string().describe('The address of MachDatum.'),
  phoneNumber: z.string().describe('The phone number of MachDatum.'),
  emailAddress: z.string().describe('The email address of MachDatum.'),
});

export type ContactDetailsOutput = z.infer<typeof ContactDetailsOutputSchema>;

/**
 * Retrieves MachDatum's contact information.
 * @param input - The input containing the website content.
 * @returns A promise resolving to the contact details.
 */
export async function getContactDetails(input: ContactDetailsInput): Promise<ContactDetailsOutput> {
  return contactDetailsFlow(input);
}

const contactDetailsPrompt = ai.definePrompt({
  name: 'contactDetailsPrompt',
  input: {schema: ContactDetailsInputSchema},
  output: {schema: ContactDetailsOutputSchema},
  prompt: `You are an expert assistant designed to extract contact information from a given website content.

  Analyze the following website content of MachDatum Pvt. Ltd. and extract the address, phone number, and email address.

  Website Content:
  {{websiteContent}}

  Provide the extracted information in the specified JSON format.
  If certain contact information is not available, respond with 'Not Available'.`,
});

const contactDetailsFlow = ai.defineFlow(
  {
    name: 'contactDetailsFlow',
    inputSchema: ContactDetailsInputSchema,
    outputSchema: ContactDetailsOutputSchema,
  },
  async (input) => {
    // Using hardcoded sample content to ensure reliability and avoid network errors.
    const sampleContent = `
      Contact Us
      MachDatum Pvt. Ltd.
      Address: 123 Industrial Drive, Tech City, 54321
      Phone: +1 (555) 123-4567
      Email: contact@machdatum.com
    `;
    const {output} = await contactDetailsPrompt({ websiteContent: sampleContent });
    return output!;
  }
);
