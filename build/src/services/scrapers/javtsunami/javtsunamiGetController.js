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
        const resolve = await adultcolony.fetchBody(url);
        const $ = (0, cheerio_1.load)(resolve);
        class JavTusamiGet {
            title;
            id;
            image;
            upload_date;
            duration;
            tags;
            description;
            embed;
            constructor() {
                this.title =
                    $("div.title-block.box-shadow").find("h1.entry-title").text() ||
                        "None";
                this.id = url?.split("/").at(3) || "None";
                this.image = $("div.desc ").find("img").attr("data-lazy-src") || "None";
                const isoDuration = $("meta[itemprop=duration]").attr("content") || "";
                this.duration =
                    (isoDuration.match(/(\d+)H/)?.[1] || "0") +
                        "h " +
                        (isoDuration.match(/(\d+)M/)?.[1] || "0") +
                        "m " +
                        (isoDuration.match(/(\d+)S/)?.[1] || "0") +
                        "s";
                const rawDate = $("meta[itemprop=uploadDate]").attr("content") || "";
                this.upload_date = rawDate
                    ? new Date(rawDate).toLocaleString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: false,
                    })
                    : "None";
                this.tags =
                    $("div.tags-list a")
                        .map((_, el) => $(el).attr("title"))
                        .get() || [];
                this.description =
                    $("div.desc").find("p").eq(1).text().trim() || "None";
                this.embed = $("meta[itemprop=embedURL]").attr("content") || "None";
            }
        }
        const jt = new JavTusamiGet();
        const result = {
            success: true,
            data: {
                title: jt.title,
                id: jt.id,
                image: jt.image,
                upload_date: jt.upload_date,
                duration: jt.duration,
                tags: jt.tags,
                description: jt.description,
            },
            assets: [jt.embed, jt.image],
            source: url,
        };
        return result;
    }
    catch (err) {
        const e = err;
        throw Error(e.message);
    }
}
