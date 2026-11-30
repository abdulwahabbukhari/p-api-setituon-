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
        class EpornerSearch {
            search;
            constructor() {
                this.search = $("div#vidresults")
                    .find("div.mb.hdy")
                    .map((i, el) => {
                    let imageSrc = $(el).find("div.mbcontent img").attr("src") || "";
                    // Check if the image src is the placeholder GIF
                    if (imageSrc ===
                        "data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==") {
                        // If it is, fetch the image URL from the data-src attribute
                        imageSrc =
                            $(el).find("div.mbcontent img").attr("data-src") || "None";
                    }
                    return {
                        link: `${options_1.default.EPORNER}${$(el).find("a").attr("href")}` || "None",
                        id: $(el).find("a").attr("href")?.replace(options_1.default.EPORNER, "") || "None",
                        title: $(el).find("p.mbtit a").text() || "None",
                        image: imageSrc,
                        views: $(el).find("span.mbvie").text() || "None",
                        duration: $(el).find("span.mbtim").text() || "None",
                        rating: $(el).find("span.mbrate").text() || "None",
                    };
                })
                    .get();
            }
        }
        const ep = new EpornerSearch();
        if (ep.search.length === 0)
            throw Error("No result found");
        const data = ep.search;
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
