'use server';

import {getWebsiteContent} from './website-service';

/**
 * Parses a sitemap XML and extracts all the URLs.
 * @param sitemapUrl The URL of the sitemap.xml file.
 * @returns A promise that resolves to an array of URLs.
 */
export async function getSitemapUrls(sitemapUrl: string): Promise<string[]> {
  try {
    const xmlContent = await getWebsiteContent(sitemapUrl);
    if (xmlContent.startsWith('Error:')) {
      console.error('Could not fetch sitemap:', xmlContent);
      return [];
    }

    const urls =
      xmlContent
        .match(/<loc>(.*?)<\/loc>/g)
        ?.map(loc => loc.replace('<loc>', '').replace('</loc>', '')) || [];

    return urls;
  } catch (error) {
    console.error('Error parsing sitemap:', error);
    return [];
  }
}
