import FireCrawlApp from '@mendable/firecrawl-js';

const Scrape = async (url: string) => {
    const result = await Firecrawl.instance.scrapeUrl(url, { 
        formats: ["markdown", "html"],
        includeTags: ["h1", "h2", "h3", "h4", "p", "img"]
    });
    return result;
}

export const Firecrawl = {
    instance: new FireCrawlApp({ apiKey: String(process.env.FIRECRAWL_API_KEY) }),
    Scrape
}