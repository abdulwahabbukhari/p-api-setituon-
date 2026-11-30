"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.scrapeContent = scrapeContent;
const cheerio_1 = require("cheerio");
const AdultColony_1 = __importDefault(require("../../../AdultColony"));
const adultcolony = new AdultColony_1.default();
async function scrapeContent(url) {
    try {
        const res = await adultcolony.fetchBody(url);
        const $ = (0, cheerio_1.load)(res);
        class HentaiCitySearch {
            search;
            constructor() {
                this.search = $("div.thumb-list.title-spacing")
                    .find("div.outer-item")
                    .map((i, el) => {
                    const link = $(el).find("a").attr("href") || "None";
                    return {
                        link: `${link}`,
                        id: link.split("/").at(-1) || "None",
                        title: $(el).find("p").find("a").attr("title") || "None",
                        image: $(el).find("img").attr("src") || "None",
                        duration: $(el).find("span.time").text().trim() || "None",
                        views: $(el).find("div.info").find("span").last().text() || "None",
                        rating: $(el).find("div.info").find("span").first().text() || "None",
                    };
                })
                    .get();
            }
        }
        const sb = new HentaiCitySearch();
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
