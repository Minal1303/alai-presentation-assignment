import { Gemini } from "../universe/ai/gemini";
import { GeminiPrompts } from "../universe/ai/prompts";
import { GeminiSchemaConfig } from "../universe/ai/schema-config";

export interface IPresentation {
    presentation_contextr: string,
    slide_context: string,
    slide_instructions: string,
    slide_title: string
};

const GenerateSlidesMetaData = async (markdown: {
    markdown: string
}): Promise<IPresentation[] | []> => {

    const prompt = GeminiPrompts.GenerateSlides(markdown.markdown);
    const config = GeminiSchemaConfig.slide;

    const response = JSON.parse(await Gemini.GenerateContent(prompt, config) || "[]");

    return response as IPresentation[];
}

export const GeminiService = {
    GenerateSlidesMetaData
};