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
        class XasiantSearch {
            search;
            constructor() {
                this.search = $("#list_videos_videos_list_search_result_items")
                    .find("div.item")
                    .map((i, el) => {
                    const link = $(el).find("a").attr("href") || "None";
                    return {
                        link: `${link}`,
                        id: link?.split("/").slice(4).join("/") || "None",
                        title: $(el).find("strong.title").text().trim() || "None",
                        image: $(el).find("img").attr("data-original") || "None",
                        duration: $(el).find("div.duration").text() || "None",
                        rating: $(el)
                            .find("div.rating")
                            .clone()
                            .children()
                            .remove()
                            .end()
                            .text()
                            .trim() || "None",
                        views: $(el).find("div.views").text() || "None",
                        video: `${options_1.default.XASIAT}/embed/${link?.split("/")[4]}` || "None",
                    };
                })
                    .get();
            }
        }
        const xa = new XasiantSearch();
        if (xa.search.length === 0)
            throw Error("No result found");
        const data = xa.search;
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
