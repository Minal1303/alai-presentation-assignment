import { Gemini } from "../universe/ai/gemini";
import { GeminiPrompts } from "../universe/ai/prompts";
import { GeminiSchemaConfig } from "../universe/ai/schema-config";
import { Firecrawl } from "../universe/firecrawl";

const Crawl = async (url: string) => {
	const result = await Firecrawl.Scrape(url);
	if (result.success) {
		return {
			markdown: result.markdown,
			html: result.html
		}
	} else {
		return null;
	}
};

const GetPresentationMeta = async ({
	markdown,
	html
}: {
	markdown: string,
	html: string
}): Promise<{
	presentationContext: {
		audience_and_location: string,
		audience_familarity: string,
		goal_of_presentation: string,
		presentation_instructions: string,
		presentation_title: string,
		raw_context: string,
		sample_text: string,
		tone_instructions: string,
		tone_type: "CUSTOM" | "DEFAULT" | "PROFESIONAL" | "CASUAL" | "PERSUASIVE" | "INSPIRATIONAL" | "EDUCATIONAL" | "NARRATIVE" | "AUTHORITATIVE" | "TECHNICAL" | "EMPATHETIC" | "CUSTOM_TONE"
	},
	imageUrls: string[]
}> => {
	const prompt = await GeminiPrompts.GeneratePresentationMeta(markdown ?? "");
	const config = await GeminiSchemaConfig.context
	const context = await Gemini.GenerateContent(prompt, config);
	let presentationContext = [];
	try {
		presentationContext = JSON.parse(context ?? "[]");
	} catch (error) {
		presentationContext = [];
	}
	const imagesPrompt = await GeminiPrompts.GenerateImagesFromUrls(html ?? "");
	const imagesConfig = await GeminiSchemaConfig.imagesFromUrls
	const images = await Gemini.GenerateContent(imagesPrompt, imagesConfig);

	let imageUrls: {
		image_name: string,
		image_url: string
	}[] = [];
	try {
		imageUrls = JSON.parse(images ?? "[]");
	} catch (error) {
		imageUrls = [];
	}

	return {
		presentationContext: presentationContext[0],
		imageUrls: imageUrls.reduce((acc, cur) => {
			acc.push(cur.image_url);
			return acc;
		}, [] as any)
	}
}


export const CrawlerService = {
	Crawl,
	GetPresentationMeta
}