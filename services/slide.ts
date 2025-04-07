import { alai } from "../universe/alai";
import type { IImage, IOutline, ISlide, IVariant } from "../universe/alai/interfaces";

const UploadImages = async (urls: string[], presentation_id: string) => {
    if(urls.length === 0) return [];
    const images = await alai.UploadImagesFromURLs({
        imageUrls: urls.filter((url) => /\.(svg|png|jpg)$/.test(url)),
        presentation_id
    });

    console.log("🖼️ Uploaded images successfully.");
    return images;
};

const AttachImagesToOutlines = (outlines: {
    first: IOutline | null;
    remaining: IOutline[];
}, images: IImage[]) => {
    return [outlines.first, ...outlines.remaining].filter(Boolean).map((outline) => ({
        ...outline,
        images_on_slide: images.map((img) => ({
            file_path: img.file_path,
            url: img.url
        }))
    }));
};

const CreateInitialSlides = async (presentation_id: string, slide_id: string, outlines: IOutline[], context: Record<string, any>) => {
    const slides = await alai.CreateSlides({
        presentation_id,
        slide_id,
        slide_outlines: outlines,
        raw_context: context.raw_context,
        presentation_instructions: context.presentation_instructions,
        starting_slide_order: 0,
        update_tone_verbosity_calibration_status: true
    });

    console.log("📽️ Created initial slides successfully.");
    return slides;
};

const ActivateAndFinalizeSlides = async (slide: ISlide, variants: IVariant[]) => {
    await alai.SetActiveVariant({ slide_id: slide.id, variant_id: variants[0].id });
    await alai.UpdateSlideEntity({ ...slide, variants, active_variant_id: variants[0].id });
    await alai.SetSlideStatus({ slide_id: slide.id, slide_status: "VARIANT_GENERATION_SELECTION" });
    await alai.PickSlideVariant({ slide_id: slide.id, variant_id: variants[0].id });
    console.log("✅ Activated and finalized first slide.");
};

const GenerateRemainingSlides = async (slides: ISlide[], presentation_id: string) => {
    for (const slide of slides) {
        const result = await alai.CreateAndStreamSlides({
            additional_instructions: slide.slide_outline.slide_instructions,
            images_on_slide: slide.slide_outline.images_on_slide,
            layout_type: "AI_GENERATED_LAYOUT",
            presentation_id,
            slide_id: slide.id,
            slide_specific_context: slide.slide_outline.slide_context,
            slide_title: slide.slide_outline.slide_title,
            update_tone_verbosity_calibration_status: false
        });

        await alai.UpdateSlideEntity({
            ...result.slide!,
            variants: result.variants,
            active_variant_id: result.variants[0].id,
            slide_status: "DEFAULT"
        });

        await alai.SetActiveVariant({ slide_id: result.slide!.id, variant_id: result.variants[0].id });
        await alai.SetSlideStatus({ slide_id: result.slide!.id, slide_status: "DEFAULT" });
        await alai.PickSlideVariant({ slide_id: result.slide!.id, variant_id: result.variants[0].id });

        console.log(`🎯 Slide generated and updated: ${slide.slide_outline.slide_title}`);
    }
};

export const SlideService = {
    UploadImages,
    AttachImagesToOutlines,
    CreateInitialSlides,
    ActivateAndFinalizeSlides,
    GenerateRemainingSlides
}