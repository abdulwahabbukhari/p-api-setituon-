"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.scrapeContent = scrapeContent;
const puppeteer_1 = __importDefault(require("puppeteer"));
const cheerio_1 = require("cheerio");
async function scrapeContent(url) {
    let browser;
    try {
        // Launch Puppeteer browser
        browser = await puppeteer_1.default.launch({
            headless: true, // Set to false for debugging
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage',
                '--disable-accelerated-2d-canvas',
                '--no-first-run',
                '--no-zygote',
                '--disable-gpu'
            ]
        });
        const page = await browser.newPage();
        // Set realistic user agent and viewport
        await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');
        await page.setViewport({ width: 1366, height: 768 });
        // Navigate to the page
        await page.goto(url, {
            waitUntil: 'networkidle2',
            timeout: 30000
        });
        // Get the HTML after JavaScript execution
        const html = await page.content();
        const $ = (0, cheerio_1.load)(html);
        class MissavSearch {
            search;
            constructor() {
                this.search = $('div[x-data=""][x-init*="initLozad"] > div')
                    .map((i, el) => {
                    const $el = $(el);
                    const linkElement = $el.find('a[href*="/en/"]').first();
                    const imageElement = $el.find("img").first();
                    const titleElement = $el.find("a.text-secondary").first();
                    const durationElement = $el.find("span.absolute.bottom-1.right-1");
                    return {
                        link: linkElement.attr("href") || "None",
                        id: linkElement.attr("href")?.split("/").pop() || "None",
                        image: imageElement.attr("data-src") ||
                            imageElement.attr("src") ||
                            "None",
                        title: titleElement.text().trim() || "None",
                        duration: durationElement.text().trim() || "None",
                    };
                })
                    .get()
                    .filter((item) => item.link !== "None");
            }
        }
        const missav = new MissavSearch();
        if (missav.search.length === 0)
            throw Error("No result found");
        const result = {
            success: true,
            data: missav.search,
            source: url,
        };
        return result;
    }
    catch (err) {
        const e = err;
        throw Error(e.message);
    }
    finally {
        if (browser) {
            await browser.close();
        }
    }
}
