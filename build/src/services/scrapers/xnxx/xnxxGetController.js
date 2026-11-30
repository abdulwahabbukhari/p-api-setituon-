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
        class XnxxGet {
            link;
            id;
            title;
            image;
            duration;
            views;
            uploaded;
            action;
            upVote;
            downVote;
            favVote;
            tags;
            models;
            thumbnail;
            bigimg;
            video;
            embed;
            constructor() {
                const thumb = $("script")
                    .map((i, el) => {
                    return $(el).text();
                })
                    .get()
                    .filter((el) => el.includes("html5player.setThumbSlideBig"))[0] ||
                    "None";
                this.thumbnail =
                    thumb.match(/html5player.setThumbSlideBig\((.*?)\)/)?.[1] || "None";
                this.bigimg =
                    thumb.match(/html5player.setThumbUrl169\((.*?)\)/)?.[1] || "None";
                this.video =
                    thumb.match(/html5player.setVideoUrlHigh\((.*?)\)/)?.[1] || "None";
                this.link = $("meta[property='og:url']").attr("content") || "None";
                this.id = this.link.split(".com/")[1] || "None";
                this.title = $("meta[property='og:title']").attr("content") || "None";
                this.image = $("meta[property='og:image']").attr("content") || "None";
                this.duration =
                    $("meta[property='og:duration']").attr("content") || "None";
                this.views = $("span.metadata").text() || "None";
                this.views = this.views.split("-")[2] || "None";
                this.uploaded =
                    $("script[type='application/ld+json']").text() || "None";
                this.uploaded =
                    this.uploaded
                        .split("uploadDate")[1]
                        .split("}")[0]
                        .split(":")[1]
                        .replace(/"/g, "")
                        .replace(/,/g, "") || "None";
                this.action = $("span.vote-actions")
                    .find("span.value")
                    .map((i, el) => {
                    return $(el).text();
                })
                    .get();
                this.upVote = this.action[0] || "None";
                this.downVote = this.action[1] || "None";
                this.favVote = $("span.rating-box.value").text() || "None";
                this.models = $("a.is-pornstar")
                    .map((i, el) => {
                    return $(el).text();
                })
                    .get();
                this.tags = $("div.metadata-row.video-tags")
                    .find("a")
                    .map((i, el) => {
                    return $(el).text();
                })
                    .get();
                this.embed = $("input#copy-video-embed").attr("value") || "None";
                this.embed =
                    this.embed
                        .split("iframe")[1]
                        .split(" ")[1]
                        .replace(/src=/g, "")
                        .replace(/"/g, "") || "None";
            }
        }
        const x = new XnxxGet();
        const data = {
            success: true,
            data: {
                title: adultcolony.removeHtmlTagWithoutSpace(x.title),
                id: x.id,
                image: x.image,
                duration: adultcolony.secondToMinute(Number(x.duration)),
                views: adultcolony.removeHtmlTag(x.views),
                rating: x.favVote,
                uploaded: x.uploaded.trim(),
                upvoted: x.upVote,
                downvoted: x.downVote,
                models: x.models,
                tags: x.tags.filter((el) => el !== "Edit tags and models"),
            },
            assets: adultcolony.removeAllSingleQuoteOnArray([
                x.embed,
                x.thumbnail,
                x.bigimg,
                x.video,
            ]),
            source: x.link,
        };
        return data;
    }
    catch (err) {
        const e = err;
        throw Error(e.message);
    }
}
