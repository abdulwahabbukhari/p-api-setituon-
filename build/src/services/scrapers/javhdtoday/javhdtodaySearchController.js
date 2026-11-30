"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.scrapeContent = scrapeContent;
const cheerio_1 = require("cheerio");
const AdultColony_1 = __importDefault(require("../../../AdultColony"));
const options_1 = __importDefault(require("../../../utils/options"));
const adultcolony = new AdultColony_1.default();
async function scrapeContent(url) {
    try {
        const res = await adultcolony.fetchBody(url);
        const $ = (0, cheerio_1.load)(res);
        class JavhdTodaySearch {
            search;
            constructor() {
                this.search = $("ul.videos")
                    .find("li")
                    .map((i, el) => {
                    return {
                        link: `${options_1.default.JAVHDTODAY}${$(el).find("a").attr("href")}` || "None",
                        id: $(el).find("a").attr("href")?.replace(/^\/+/, "") || "None",
                        code: $(el)
                            .find("span.video-overlay1.badge.transparent")
                            .text()
                            .trim() || "None",
                        image: $(el).find("div.video-thumb img").attr("src") || "None",
                        title: $(el).find("span.video-title").text() || "None",
                        duration: $(el)
                            .find("span.video-overlay.badge.transparent")
                            .text()
                            .replace("HD ", "")
                            .trim() || "None",
                        uploaded_on: $(el).find("span.video-overlay2.badge1.transparent1").text() ||
                            "None",
                    };
                })
                    .get();
            }
        }
        const jht = new JavhdTodaySearch();
        if (jht.search.length === 0)
            throw Error("No result found");
        const data = jht.search;
        const result = {
            success: true,
            data: data,
            source: url,
        };
        return result;
    }
    catch (err) {
        const e = err;
        throw Error(e.message);
    }
}
