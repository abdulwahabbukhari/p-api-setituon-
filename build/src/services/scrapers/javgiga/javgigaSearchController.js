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
        class JavGigaSearch {
            search;
            constructor() {
                this.search = $("div.videos-list")
                    .find("article")
                    .map((i, el) => {
                    return {
                        link: `${$(el).find("a").attr("href")}` || "None",
                        id: $(el).find("a").attr("href")?.split("/").at(3) || "None",
                        image: $(el).find("div.post-thumbnail img").attr("data-src") || "None",
                        title: $(el).find("header.entry-header span").text() || "None",
                    };
                })
                    .get();
            }
        }
        const jga = new JavGigaSearch();
        if (jga.search.length === 0)
            throw Error("No result found");
        const data = jga.search;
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
