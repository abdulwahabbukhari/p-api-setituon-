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
        const resolve = await adultcolony.fetchBody(url);
        const $ = (0, cheerio_1.load)(resolve);
        class XasiantGet {
            link;
            id;
            title;
            image;
            duration;
            rating;
            embed;
            related_videos;
            constructor() {
                this.link = $("link[rel='canonical']").attr("href") || "None";
                this.id = this.link?.split("/").slice(4).join("/") || "None";
                this.title = $("div.headline").find("h1").text() || "None";
                this.image = $("meta[property='og:image']").attr("content") || "None";
                this.rating = $("span.object_rating").text() || "None";
                this.embed =
                    `${options_1.default.XASIAT}/embed/${this.link.split("/").at(4)}` || "None";
                this.related_videos = $("#list_videos_related_videos_items")
                    .find("div.item")
                    .map((i, el) => {
                    return {
                        title: $(el).find("strong.title").text().trim() || "None",
                        image: $(el).find("img").attr("data-original") || "None",
                        views: $(el).find("div.views").text() || "None",
                        duration: $(el).find("div.duration").text() || "None",
                        url: $(el).find("a").attr("href") || "None",
                    };
                })
                    .get();
            }
        }
        const xt = new XasiantGet();
        const data = {
            success: true,
            data: {
                title: adultcolony.removeHtmlTagWithoutSpace(xt.title),
                id: xt.id,
                image: xt.image,
                duration: adultcolony.secondToMinute(Number(xt.duration)),
                rating: xt.rating,
            },
            related_videos: xt.related_videos,
            assets: [xt.embed, xt.image],
            source: xt.link,
        };
        return data;
    }
    catch (err) {
        const e = err;
        throw Error(e.message);
    }
}
