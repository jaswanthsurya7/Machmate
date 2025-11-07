'use server';

/**
 * Fetches the raw HTML content of a given URL.
 * NOTE: This is a basic implementation. For complex client-side rendered websites (SPAs),
 * a more sophisticated solution like a headless browser (e.g., Puppeteer) would be necessary
 * to get the fully rendered content. For `machdatum.com`, which appears to be server-rendered,
 * this approach is sufficient.
 * @param url The URL of the website to fetch.
 * @returns A promise that resolves to the HTML content as a string.
 */
export async function getWebsiteContent(url: string): Promise<string> {
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      },
      next: {
        revalidate: 3600, // Revalidate every hour
      },
    });

    if (!response.ok) {
      console.error(`Failed to fetch website content. Status: ${response.status}`);
      return `Error: Could not retrieve website content from ${url}. Status code: ${response.status}`;
    }

    const text = await response.text();
    return text;
  } catch (error) {
    console.error('Error fetching website content:', error);
    return `Error: An exception occurred while trying to retrieve website content from ${url}.`;
  }
}
