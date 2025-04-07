// import { eleven } from "./universe/ai/el";
// import { Gemini } from "./universe/ai/gemini";
// import { GeminiPrompts } from "./universe/ai/prompts";
// import { GeminiSchemaConfig } from "./universe/ai/schema-config";
// import fs from "fs";
// import path from "path";

// const VIDEOS_ROOT = path.join(process.cwd(), 'videos');

// const data = [
//     {
//         slide_title: "Real-World Examples with Source Code",
//         slide_instructions: "Use a layout that allows for step-by-step explanation of the examples. Include links or references to the tutorials for further exploration.",
//         slide_context: "- Example 1: Research agent to automate 90% of the work while keeping human control to prevent AI hallucinations. Tutorial available on CopilotKit's documentation.\n- Example 2: Travel agent to search locations and plan trips based on user preferences. This can be automated using CopilotKit, LangGraph, and Google Maps API. Tutorial available on CopilotKit's documentation.\n- Tutorials break down the steps, including technical details, for building these applications.",
//     },
//     {
//         slide_title: "Introduction to AI Agents and CoAgents",
//         slide_instructions: "Use a clear and engaging layout to introduce the concepts of AI agents and CoAgents. Include a visual example of CoAgents in action, such as a diagram or flowchart.",
//         slide_context: "- AI agents are automated systems designed to perform specific tasks autonomously.\n- CoAgents are a specialized type of AI agents that involve human input at critical moments to prevent errors and improve outcomes.\n- Example: A sales professional submits a travel reimbursement in the wrong currency, causing errors. CoAgents can step in, ask for human input, and correct the mistake before it escalates.\n- CopilotKit is a framework for integrating AI copilots into products, offering React components for AI chat, generative UI, and autocomplete.\n- Developers can use LangGraph SDK and CoAgents to build AI agents tailored to specific workflows.\n- Future features of CoAgents include agent steering and subgraph support.",
//     },
//     {
//         slide_title: "Integration of CoAgents with CrewAI",
//         slide_instructions: "Use a 2-column layout with text on one side and a diagram or visual representation of CrewAI integration on the other. Highlight the benefits of Crews and Flows.",
//         slide_context: "- CrewAI is a framework for orchestrating role-playing AI agents, allowing developers to create a crew of AI agents with specific roles and responsibilities.\n- CrewAI offers two approaches:\n  - Crews: Define the agents working together for autonomous problem-solving and creative collaboration.\n  - Flows: Define the process for deterministic outcomes, structured workflows, and secure execution.\n- CopilotKit integrates with CrewAI, enabling developers to turn Flows and Crews into agent-native apps quickly.\n- Example resources:\n  - CrewAI Crews with CoAgents: Quickstart guide.\n  - CrewAI Flows with CoAgents: Quickstart guide.\n- A short course by Andrew Ng on building Multi AI Agent Systems with CrewAI is available for beginners.",
//     },
//     {
//         slide_title: "Common Pitfalls and Best Practices",
//         slide_instructions: "Use a layout that contrasts pitfalls and best practices side by side. Include a case study example (e.g., Zillow) to illustrate the importance of balanced automation.",
//         slide_context: "- Common pitfalls in automation:\n  - Automation overkill: Automating everything can reduce the human touch and negatively impact the experience.\n  - \"Set it and forget it\": Failing to monitor CoAgents' performance can lead to missed opportunities for improvement.\n- Example: Zillow's iBuying business failed due to over-reliance on automation, leading to financial losses. (CNET report available for reference.)\n- Best practices:\n  - Keep humans in the loop to ensure quality and adaptability.\n  - Monitor performance and gather user feedback to improve logic.\n- Article on top automation pitfalls and how to avoid them by Maria on CIO provides additional insights.",
//     }
// ];

// // Utility to extract slide ID from the URL
// const getSlideIdFromUrl = (url: string): string => {
//     const match = url.match(/\/view\/([^/?#]+)/);
//     return match ? match[1] : `unknown-${Date.now()}`;
// };

// // Main function, accepts the presentation URL
// const main = async (presentationUrl: string) => {
//     const slideId = getSlideIdFromUrl(presentationUrl);
//     const dirPath = path.join(VIDEOS_ROOT, slideId, "audios");

//     const responses: string[] = [];

//     for (let i = 1; i <= data.length; i++) {
//         const slide = data[i-1];

//         const prompt = await GeminiPrompts.GenerateSpeech(JSON.stringify(slide));
//         const config = await GeminiSchemaConfig.speechSchema;
//         const response = await Gemini.GenerateContent(prompt, config);

//         const parsed = JSON.parse(response ?? "{}");
//         const speechText = parsed[0]?.speech || "";

//         responses.push(speechText);

//         const audioBuffer = await eleven.TextToSpeech(speechText);

//         if (!fs.existsSync(dirPath)) {
//             fs.mkdirSync(dirPath, { recursive: true });
//         }

//         fs.writeFileSync(path.join(dirPath, `${i}.mp3`), audioBuffer);
//         console.log(`✅ Saved audio: ${dirPath}/${i}.mp3`);
//     }
// };

import fs from "fs";
import path from "path";
import { GeminiPrompts } from "../universe/ai/prompts";
import { GeminiSchemaConfig } from "../universe/ai/schema-config";
import { Gemini } from "../universe/ai/gemini";
import { eleven } from "../universe/ai/el";
import ffmpeg from "fluent-ffmpeg";
import util from "util";
import { exec as execCb } from "child_process";
const exec = util.promisify(execCb);

const VIDEOS_ROOT = path.join(process.cwd(), 'videos');

const getSlideIdFromUrl = (url: string): string => {
    const match = url.match(/\/view\/([^/?#]+)/);
    return match ? match[1] : `unknown-${Date.now()}`;
};

const getAudioDuration = async (filePath: string): Promise<number> => {
    const { stdout } = await exec(`ffprobe -i "${filePath}" -show_entries format=duration -v quiet -of csv="p=0"`);
    return parseFloat(stdout.trim());
};

// Create segment for one image/audio
const createVideoSegment = (image: string, audio: string, output: string): Promise<string> => {
    return new Promise(async (resolve, reject) => {
        const duration = await getAudioDuration(audio);

        ffmpeg()
            .input(image)
            .loop(duration)
            .input(audio)
            .outputOptions([
                "-c:v libx264",
                "-tune stillimage",
                "-c:a aac",
                "-b:a 192k",
                "-pix_fmt yuv420p",
                "-shortest",
                "-map 0:v:0",
                "-map 1:a:0"
            ])
            .output(output)
            .on("end", () => resolve(output))
            .on("error", (err) => reject(`Error generating segment: ${err}`))
            .run();
    });
};

export const Present = {
    CreateAudio: async ({
        slides,
        presentationUrl,
    }: {
        slides: {
            slide_title: string;
            slide_instructions: string;
            slide_context: string;
        }[];
        presentationUrl: string;
    }) => {
        const slideId = getSlideIdFromUrl(presentationUrl);
        const dirPath = path.join(VIDEOS_ROOT, slideId, "audios");

        if (!fs.existsSync(dirPath)) {
            fs.mkdirSync(dirPath, { recursive: true });
        }

        for (let i = 1; i <= slides.length; i++) {
            const slide = slides[i - 1];

            const prompt = await GeminiPrompts.GenerateSpeech(JSON.stringify(slide));
            const config = await GeminiSchemaConfig.speechSchema;
            const response = await Gemini.GenerateContent(prompt, config);

            const parsed = JSON.parse(response ?? "{}");
            const speechText = parsed[0]?.speech || "";

            const audioBuffer = await eleven.TextToSpeech(speechText);
            const filePath = path.join(dirPath, `${i}.mp3`);

            fs.writeFileSync(filePath, audioBuffer);
            console.log(`✅ Saved audio: ${filePath}`);
        };
        return;
    },
    CreateVideo: async ({ presentationUrl }: { presentationUrl: string }) => {
        const slideId = getSlideIdFromUrl(presentationUrl);
        const segmentDir = path.join(VIDEOS_ROOT, slideId, "segments");
        const imageDir = path.join(VIDEOS_ROOT, slideId, "slides");
        const audioDir = path.join(VIDEOS_ROOT, slideId, "audios");
        const finalOutput = path.join(VIDEOS_ROOT, slideId, "final_video.mp4");

        if (!fs.existsSync(segmentDir)) fs.mkdirSync(segmentDir, { recursive: true });

        const segments: string[] = [];

        const audioFiles = fs.readdirSync(audioDir).filter(f => f.endsWith(".mp3")).sort();

        for (let i = 0; i < audioFiles.length; i++) {
            const audio = path.join(audioDir, `${i + 1}.mp3`);
            const image = path.join(imageDir, `${i + 1}.png`);
            const segmentOutput = path.join(segmentDir, `segment - ${i + 1}.mp4`);

            console.log(`🎬 Creating segment ${i + 1}`);
            await createVideoSegment(image, audio, segmentOutput);
            segments.push(segmentOutput);
        }

        const concatFile = path.join(segmentDir, "concat.txt");
        fs.writeFileSync(concatFile, segments.map(s => `file '${path.resolve(s)}'`).join("\n"));

        await exec(`ffmpeg -f concat -safe 0 -i "${concatFile}" -c copy "${finalOutput}"`);

        console.log("✅ Final video created at:", finalOutput);
        return finalOutput;
    }
};
