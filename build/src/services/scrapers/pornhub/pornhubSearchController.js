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
        class PornhubSearch {
            search;
            data;
            constructor() {
                this.search = $("div.wrap")
                    .map((i, el) => {
                    const link = $(el).find("a").attr("href");
                    const id = link?.split("=")[1];
                    const title = $(el).find("a").attr("title");
                    const image = $(el).find("img").attr("src");
                    const duration = $(el).find("var.duration").text();
                    const views = $(el).find("div.videoDetailsBlock").find("span.views").text();
                    return {
                        link: `${options_1.default.PORNHUB}${link}`,
                        id: id,
                        title: title,
                        image: image,
                        duration: duration,
                        views: views,
                        video: `${options_1.default.PORNHUB}/embed/${id}`,
                    };
                }).get();
                this.data = this.search.filter((el) => {
                    return el.link.includes("javascript:void(0)") === false && el.image?.startsWith("data:image") === false;
                });
            }
        }
        const ph = new PornhubSearch();
        if (ph.search.length === 0)
            throw Error("No result found");
        const data = ph.data;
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
