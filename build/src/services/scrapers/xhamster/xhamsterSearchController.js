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
        class XhamsterSearch {
            search;
            constructor() {
                const views = $("div.video-thumb-views")
                    .map((i, el) => {
                    const views = $(el).text();
                    return views;
                }).get();
                const duration = $("div[data-role='video-duration']")
                    .map((i, el) => {
                    const duration = $(el).text();
                    return duration;
                }).get();
                this.search = $("a.video-thumb__image-container")
                    .map((i, el) => {
                    const link = $(el).attr("href");
                    return {
                        link: `${link}`,
                        id: link?.split("/")[3] + "/" + link?.split("/")[4],
                        title: $(el).find("img").attr("alt"),
                        image: $(el).find("img").attr("src"),
                        duration: duration[i],
                        views: views[i],
                        video: `${options_1.default.XHAMSTER}/embed/${link?.split("-").pop()}`
                    };
                }).get();
            }
        }
        const xh = new XhamsterSearch();
        if (xh.search.length === 0)
            throw Error("No result found");
        const data = xh.search;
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
