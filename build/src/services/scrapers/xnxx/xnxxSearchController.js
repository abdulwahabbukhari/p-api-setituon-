"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.scrapeContent = scrapeContent;
const cheerio_1 = require("cheerio");
const options_1 = __importDefault(require("../../../utils/options"));
const AdultColony_1 = __importDefault(require("../../../AdultColony"));
const adultcolony = new AdultColony_1.default();
async function scrapeContent(url) {
    try {
        const res = await adultcolony.fetchBody(url);
        const $ = (0, cheerio_1.load)(res);
        class XnxxSearch {
            search;
            constructor() {
                this.search = $("div.mozaique > div")
                    .map((i, el) => {
                    const rawText = $(el)
                        .find("div.thumb-under")
                        .text()
                        .split("\n")
                        .map((el) => el.trim())
                        .filter((el) => el !== "") || [];
                    const title = rawText[0] || "";
                    const viewsAndRating = rawText[1] || "";
                    const duration = rawText[2] || "";
                    const [views, rating] = viewsAndRating.split(" ").filter(Boolean);
                    return {
                        link: `${options_1.default.XNXX}${$(el).find("a").attr("href")}`,
                        id: $(el).find("a").attr("href")?.slice(1, -1),
                        title: title,
                        image: $(el)
                            .find("img")
                            .attr("data-src")
                            ?.replace("thumbs169xnxx", "thumbs169xnxxlll"),
                        duration: duration,
                        views: views || "0",
                        rating: rating || "0%",
                        video: `${options_1.default.XNXX}/embedframe/${$(el)
                            .find("img")
                            .attr("data-videoid")}`,
                    };
                })
                    .get();
            }
        }
        const x = new XnxxSearch();
        if (x.search.length === 0)
            throw Error("No result found");
        const data = x.search;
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
