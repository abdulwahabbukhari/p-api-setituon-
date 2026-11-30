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
        class SpankBangGet {
            title;
            link;
            image;
            views;
            rating;
            embed;
            video;
            related_videos;
            constructor() {
                this.title = $("h1.main_content_title").text() || "None";
                this.link = $("link[rel='canonical']").attr("href") || "None";
                this.image =
                    $("#player_wrapper_outer").find("img").attr("data-src") || "None";
                this.views =
                    $("span[data-testid='views']")
                        .find("span")
                        .last()
                        .text()
                        .split(/\s+/)[0] || "None";
                this.rating =
                    $("span[data-testid='rates']")
                        .find("span")
                        .last()
                        .text()
                        .split(/\s+/)[0] || "None";
                this.embed =
                    `${options_1.default.SPANKBANG}/${this.link.split("/").at(3)}/embed` || "None";
                this.video =
                    $("#main_video_player").find("source").attr("src") || "None";
                this.related_videos = $("div.similar")
                    .find("div.video-item")
                    .map((i, el) => {
                    return {
                        title: $(el).find("span.text-secondary.text-body-md.block").text() ||
                            "None",
                        image: $(el).find("img").attr("data-src") || "None",
                        views: $(el)
                            .find("span[data-testid='views']")
                            .find("span")
                            .last()
                            .text() || "None",
                        duration: $(el).find("span.video-badge.l").text().trim() || "None",
                        url: `${options_1.default.SPANKBANG}${$(el).find("a").attr("href")}` || "None",
                    };
                })
                    .get();
            }
        }
        const sb = new SpankBangGet();
        const result = {
            success: true,
            data: {
                title: sb.title,
                link: sb.link,
                image: sb.image,
                views: sb.views,
                rating: sb.rating,
            },
            related_videos: sb.related_videos,
            assets: [sb.embed, sb.video, sb.image],
            source: url,
        };
        return result;
    }
    catch (err) {
        const e = err;
        throw Error(e.message);
    }
}
