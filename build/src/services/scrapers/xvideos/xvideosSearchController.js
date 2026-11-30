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
        class XvideosSearch {
            search;
            constructor() {
                const data = $("div.thumb-under")
                    .map((i, el) => {
                    return {
                        title: $(el).find("a").attr("title"),
                        duration: $(el)
                            .find("span.bg")
                            .find("span.duration")
                            .map((i, el) => {
                            return $(el).text();
                        })
                            .get()[0],
                    };
                })
                    .get();
                this.search = $("div.mozaique.cust-nb-cols")
                    .find("div.thumb")
                    .map((i, el) => {
                    return {
                        link: `${options_1.default.XVIDEOS}${$(el).find("a").attr("href")}` || "None",
                        id: $(el).find("a").attr("href") || "None",
                        image: $(el)
                            .find("img")
                            .attr("data-src")
                            ?.replace("thumbs169", "thumbs169lll") || "None",
                        title: data[i].title || "None",
                        duration: data[i].duration === data[i + 1]?.duration
                            ? ""
                            : data[i].duration || "None",
                        video: `${options_1.default.XVIDEOS}/embedframe/${$(el)
                            .find("img")
                            .attr("data-videoid")}`,
                    };
                })
                    .get();
                this.search = this.search.filter((el) => {
                    return !el.id.includes("THUMBNUM");
                });
                this.search = this.search.filter((el) => {
                    return el.id.includes("/video");
                });
            }
        }
        const xv = new XvideosSearch();
        if (xv.search.length === 0)
            throw Error("No result found");
        const data = xv.search;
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
