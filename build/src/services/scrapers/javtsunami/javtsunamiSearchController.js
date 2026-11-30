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
        class JavTsunamiSearch {
            search;
            constructor() {
                this.search = $("div")
                    .find("article")
                    .map((i, el) => {
                    return {
                        link: `${$(el).find("a").attr("href")}` || "None",
                        id: $(el).find("a").attr("href")?.replace(`${options_1.default.JAVTSUNAMI}/`, "") ||
                            "None",
                        image: $(el)
                            .find("div.post-thumbnail-container img")
                            .attr("data-src") || "None",
                        title: $(el).find("header.entry-header span").text() || "None",
                        views: $(el).find("span.views").text() || "None",
                        duration: $(el).find("span.duration").text().trim() || "None",
                    };
                })
                    .get();
            }
        }
        const jts = new JavTsunamiSearch();
        if (jts.search.length === 0)
            throw Error("No result found");
        const data = jts.search;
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
