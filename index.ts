import { CrawlerService } from "./services/crawl";
import { alai } from "./universe/alai";
import { logger } from "./universe/logger";
import readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';
import { exec } from 'child_process';
import { Puppeteer } from "./services/puppeteer";
import { Present } from "./services/present";
import { PresentationService } from "./services/presentation";
import { SlideService } from "./services/slide";
import dotenv from "dotenv";

const openInBrowser = (url: string) => {
  const platform = process.platform;
  if (platform === 'darwin') {
    exec(`open "${url}"`);
  } else if (platform === 'win32') {
    exec(`start "" "${url}"`);
  } else {
    exec(`xdg-open "${url}"`);
  }
};

const loginToAlai = async () => {
  await alai.Login({
    email: String(process.env.LOGIN_EMAIL),
    password: String(process.env.LOGIN_PASSWORD)
  });
  console.log("✅ Logged in successfully.");
};

const main = async (url: string, range: "1" | "2-5" | "6-10" | "11-15" | "16-20" | "21-25") => {
  dotenv.config();
  logger.Loader();

  const result = await CrawlerService.Crawl(url);
  if (!result) throw new Error("❌ Failed to crawl the URL");
  console.log("🔍 Crawled the URL successfully.");

  const { presentationContext, imageUrls } = await PresentationService.GetPresentationMetadata(result.markdown ?? "", result.html ?? "");
  if(!presentationContext) {
    throw new Error("❌ Failed to get presentation metadata");
  }
  await loginToAlai();

  const presentation = await PresentationService.SetupPresentation(presentationContext.presentation_title);
  const questions = await alai.GetPresentationQuestions({ presentation_id: presentation.id });
  const answeredQuestions = PresentationService.AnswerPresentationQuestions(questions, presentationContext);

  const outlines = await PresentationService.PrepareOutline(presentation.id, presentationContext, range, answeredQuestions);
  await PresentationService.CalibrateToneAndVerbosity(presentation.id, presentationContext);

  const images = await SlideService.UploadImages(imageUrls, presentation.id);
  const outlinesWithImages = SlideService.AttachImagesToOutlines(outlines, images);

  const slides = await SlideService.CreateInitialSlides(
    presentation.id,
    presentation.slides.find((s) => s.slide_order === 0)!.id,
    outlinesWithImages as any,
    presentationContext
  );

  if (slides.slide) {
    await SlideService.ActivateAndFinalizeSlides(slides.slide, slides.variants);
    await SlideService.GenerateRemainingSlides(
      slides.presentation?.slides.filter((slide) => slide.id !== slides.slide?.id) ?? [],
      presentation.id
    );

    const shareRes = await alai.MakePresentationShareable({ presentation_id: presentation.id });
    console.log("🔗 Presentation is now shareable:");
    console.log(shareRes);
    const url = await rl.question("Do you want to open the presentation now? (y/n): ");
    if (url.toLowerCase() === "y") {
      console.log("🔗 Opening now:");
      openInBrowser(shareRes.link);
    }
    const q = await rl.question("Do you want to generate the video of this presentation? (y/n): ");
    if (q.toLowerCase() === "y") {
      await Puppeteer.Screenshot(shareRes.link);
      await Present.CreateAudio({
        slides: slides.presentation?.slides.map((s) => {
          return {
            slide_title: s.slide_outline.slide_title,
            slide_instructions: s.slide_outline.slide_instructions,
            slide_context: s.slide_outline.slide_context,
          }
        }) as any,
        presentationUrl: shareRes.link
      });
      await Present.CreateVideo({
        presentationUrl: shareRes.link
      });
    };
  }

  console.log("🔗 Job is now done, resting in peas...");
  process.exit(0);
};

const rl = readline.createInterface({ input, output });

const url = await rl.question("🌐 Enter the article URL: ");
const range = await rl.question("🔍 Enter the range of slides to generate (Chhose from 1, 2-5, 6-10, 11-15, 16-20, 21-25): ");
console.log("🔍 Crawling the URL...");
await main(url, range as any);
rl.close();
