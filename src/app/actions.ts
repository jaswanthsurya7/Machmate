'use server';

import { getCompanyInsights } from '@/ai/flows/company-insights';
import { getContactDetails } from '@/ai/flows/contact-details';
import { getMachDatumInfo } from '@/ai/flows/informational-queries';
import { getWebsiteContent } from '@/services/website-service';
import { getSitemapUrls } from '@/services/sitemap-service';

const MACHDATUM_URL = 'https://www.machdatum.com/';

export async function getInformationalQueryResponse(query: string) {
  try {
    const result = await getMachDatumInfo({ query });
    return result.response;
  } catch (error) {
    console.error(error);
    return 'Sorry, I encountered an error. Please try again.';
  }
}

export async function getCompanyInsightsResponse() {
  try {
    const websiteContent = await getWebsiteContent(MACHDATUM_URL);
    if(websiteContent.startsWith('Error:')) {
        return 'Sorry, I could not fetch the company website content to generate insights.';
    }
    const result = await getCompanyInsights({ websiteContent });
    return result.summary;
  } catch (error) {
    console.error(error);
    return 'Sorry, I encountered an error while fetching company insights.';
  }
}

export async function getContactDetailsResponse() {
  try {
    const websiteContent = await getWebsiteContent(MACHDATUM_URL);
     if(websiteContent.startsWith('Error:')) {
        return 'Sorry, I could not fetch the company website content to get contact details.';
    }
    const result = await getContactDetails({ websiteContent });
    
    const details = [
        result.address !== 'Not Available' ? `Address: ${result.address}` : null,
        result.phoneNumber !== 'Not Available' ? `Phone: ${result.phoneNumber}` : null,
        result.emailAddress !== 'Not Available' ? `Email: ${result.emailAddress}` : null,
    ].filter(Boolean);

    if (details.length === 0) {
        return "I couldn't find any contact details on the website.";
    }

    return `Here are the contact details I found:\n\n${details.join('\n')}`;

  } catch (error) {
    console.error(error);
    return 'Sorry, I encountered an error while fetching contact details.';
  }
}

export async function getWebsiteSitemap() {
  try {
    const urls = await getSitemapUrls('https://www.machdatum.com/sitemap.xml');
    return urls;
  } catch (error) {
    console.error('Error getting sitemap:', error);
    return [];
  }
}
