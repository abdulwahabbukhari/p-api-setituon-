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
        class SpankBangSearch {
            search;
            constructor() {
                this.search = $("div.video-list.video-rotate.with-ads")
                    .find("div.video-item")
                    .map((i, el) => {
                    return {
                        link: `${options_1.default.SPANKBANG}${$(el).find("a").attr("href")}` || "None",
                        id: $(el).find("a").attr("href") || "None",
                        title: $(el).find("p.line-clamp-2").find("a").attr("title") || "None",
                        image: $(el).find("a.thumb img").attr("data-src") || "None",
                        duration: $(el).find("a span.video-badge.l").text().trim() || "None",
                        views: $(el)
                            .find("span[data-testid='views']")
                            .find("span")
                            .last()
                            .text()
                            .split(/\s+/)[0] || "None",
                        rating: $(el)
                            .find("span[data-testid='rates']")
                            .find("span")
                            .last()
                            .text()
                            .split(/\s+/)[0] || "None",
                    };
                })
                    .get();
            }
        }
        const sb = new SpankBangSearch();
        if (sb.search.length === 0)
            throw Error("No result found");
        const data = sb.search;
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
