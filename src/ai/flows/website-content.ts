'use server';

/**
 * @fileOverview A Genkit flow to get the content of a website.
 *
 * - getWebsiteContentFlow - A function that gets the content of a website.
 * - WebsiteContentInput - The input type for the getWebsiteContentFlow function.
 * - WebsiteContentOutput - The return type for the getWebsiteContentFlow function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { getWebsiteContent as getWebsiteContentService } from '@/services/website-service';
import { getSitemapUrls as getSitemapUrlsService } from '@/services/sitemap-service';


const WebsiteContentInputSchema = z.object({
  url: z.string().describe('The URL of the website to get the content from.'),
});
export type WebsiteContentInput = z.infer<typeof WebsiteContentInputSchema>;

const WebsiteContentOutputSchema = z.object({
  content: z.string().describe('The content of the website.'),
});
export type WebsiteContentOutput = z.infer<typeof WebsiteContentOutputSchema>;

export async function getWebsiteContent(input: WebsiteContentInput): Promise<WebsiteContentOutput> {
  return getWebsiteContentFlow(input);
}

const getWebsiteContentTool = ai.defineTool(
    {
      name: 'getWebsiteContent',
      description: 'Get the content of a website page.',
      inputSchema: WebsiteContentInputSchema,
      outputSchema: WebsiteContentOutputSchema,
    },
    async (input) => {
      const content = await getWebsiteContentService(input.url);
      return { content };
    }
  );

const getSitemapUrlsTool = ai.defineTool(
    {
        name: 'getSitemapUrls',
        description: 'Get all the URLs from a sitemap.',
        inputSchema: z.object({ sitemapUrl: z.string() }),
        outputSchema: z.object({ urls: z.array(z.string()) }),
    },
    async (input) => {
        const urls = await getSitemapUrlsService(input.sitemapUrl);
        return { urls };
    }
);

const getWebsiteContentFlow = ai.defineFlow(
  {
    name: 'getWebsiteContentFlow',
    inputSchema: WebsiteContentInputSchema,
    outputSchema: WebsiteContentOutputSchema,
  },
  async (input) => {
    const content = await getWebsiteContentService(input.url);
    return { content };
  }
);
