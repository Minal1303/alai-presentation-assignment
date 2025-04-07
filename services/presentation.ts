import { alai } from "../universe/alai";
import type { IQuestion } from "../universe/alai/interfaces";
import { CrawlerService } from "./crawl";

const GetPresentationMetadata = async (markdown: string, html: string) => {
    const { presentationContext, imageUrls } = await CrawlerService.GetPresentationMeta({ markdown, html });
    console.log("🧠 Got presentation metadata successfully.");
    return {
        presentationContext,
        imageUrls: imageUrls.filter((url) => /\.(svg|png|jpg)$/.test(url))
    };
};

const SetupPresentation = async (title: string) => {
    const themes = await alai.GetThemes();
    const presentation = await alai.CreateNewPresentation({
        presentation_title: title,
        theme_id: themes[0].id
    });

    await alai.UpdatePresentationTheme({
        presentation_id: presentation.id,
        theme_id: themes[4].id
    });

    console.log("🎨 Presentation created and theme updated successfully.");
    return presentation;
};

const AnswerPresentationQuestions = (questions: IQuestion[], context: Record<string, any>) => {
    return questions.map((q) => ({
        ...q,
        answer:
            q.question_type === "AUDIENCE_CURRENT_KNOWLEDGE"
                ? context.audience_familarity
                : q.question_type === "AUDIENCE_INFORMATION"
                    ? context.audience_and_location
                    : context.goal_of_presentation
    }));
};

const PrepareOutline = async (presentation_id: string, context: Record<string, any>, range: string, questions: IQuestion[]) => {
    const outlines = await alai.GenerateSlidesOutline({
        presentation_id,
        slide_order: 0,
        raw_context: context.raw_context,
        presentation_instructions: context.presentation_instructions,
        slide_range: range,
        presentation_questions: questions
    });

    console.log("📝 Generated slides outline successfully.");
    return outlines;
};

const CalibrateToneAndVerbosity = async (presentation_id: string, context: Record<string, any>) => {
    const toneRes = await alai.CalibrateTone({
        presentation_id,
        original_text: context.sample_text,
        tone_type: context.tone_type,
        tone_instructions: context.tone_type === "CUSTOM" ? context.tone_instructions ?? "Make it sound technical." : null
    });

    console.log("🎤 Calibrated tone successfully.");

    const verbosityRes = await alai.CalibrateVerbosity({
        presentation_id,
        original_text: toneRes.sample_text,
        verbosity_level: 5,
        previous_verbosity_level: 5,
        tone_type: context.tone_type,
        tone_instructions: context.tone_type === "CUSTOM" ? context.tone_instructions ?? "Make it sound technical." : null
    });

    console.log("🔊 Calibrated verbosity successfully.");
    return verbosityRes;
};

export const PresentationService = {
    GetPresentationMetadata,
    SetupPresentation,
    AnswerPresentationQuestions,
    PrepareOutline,
    CalibrateToneAndVerbosity    
}