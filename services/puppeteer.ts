import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

const WAIT_BETWEEN_SLIDES_MS = 2000;
const VIDEOS_ROOT = path.join(process.cwd(), 'videos');

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Utility to extract slide ID from the URL
const getSlideIdFromUrl = (url: string): string => {
    const match = url.match(/\/view\/([^/?#]+)/);
    return match ? match[1] : `unknown-${Date.now()}`;
};

export const Puppeteer = {
    Screenshot: async (presentationUrl: string): Promise<string> => {
        const slideId = getSlideIdFromUrl(presentationUrl);
        const imageOutputDir = path.join(VIDEOS_ROOT, slideId, 'slides');

        const browser = await puppeteer.launch({
            defaultViewport: null,
        });

        const page = await browser.newPage();
        await page.goto(presentationUrl, { waitUntil: 'networkidle0' });

        // Get total number of slides
        const getSlideInfo = async () => {
            const text = await page.$eval('div.rt-Flex > span.rt-Text', el => el.textContent?.trim() || '');
            const match = text.match(/(\d+)\s*\/\s*(\d+)/);
            if (!match) return { current: 0, total: 0 };
            return { current: parseInt(match[1]), total: parseInt(match[2]) };
        };

        const { total } = await getSlideInfo();
        console.log(`🧾 Found ${total} slides.`);

        // Click fullscreen button
        const buttons = await page.$$('div._topBarButton_n7djy_1');
        for (const btn of buttons) {
            const pathEl = await btn.$('svg path');
            if (!pathEl) continue;

            const d = await page.evaluate(el => el.getAttribute('d'), pathEl);
            if (d?.startsWith('M5.86663')) {
                await btn.click();
                console.log('🖥️ Fullscreen button clicked');
                break;
            }
        }

        // Create directory
        fs.mkdirSync(imageOutputDir, { recursive: true });

        // Screenshot loop
        for (let i = 1; i <= total; i++) {
            await wait(WAIT_BETWEEN_SLIDES_MS);

            const slidePath = path.join(imageOutputDir, `${i}.png`);
            await page.screenshot({ path: slidePath });
            console.log(`📸 Captured slide ${i}`);

            if (i < total) {
                await page.keyboard.press('ArrowRight');
            }
        }

        console.log(`✅ All slides saved in ${imageOutputDir}`);
        await browser.close();

        return imageOutputDir;
    }
};
