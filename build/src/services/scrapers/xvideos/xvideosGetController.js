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
        class XvideosGet {
            link;
            id;
            title;
            image;
            duration;
            views;
            rating;
            publish;
            upVote;
            downVote;
            video;
            tags;
            models;
            thumbnail;
            bigimg;
            embed;
            constructor() {
                this.link = $("meta[property='og:url']").attr("content") || "None";
                this.id = this.link.split("/")[3] + "/" + this.link.split("/")[4] || "None";
                this.title = $("meta[property='og:title']").attr("content") || "None";
                this.image = $("meta[property='og:image']").attr("content") || "None";
                this.duration = $("meta[property='og:duration']").attr("content") || "0";
                this.views = $("div#v-views").find("strong.mobile-hide").text() || "None";
                this.rating = $("span.rating-total-txt").text() || "None";
                this.publish = $("script[type='application/ld+json']").text() || "None";
                this.publish = this.publish
                    .split("uploadDate")[1]
                    .split("}")[0]
                    .split(":")[1]
                    .replace(/"/g, "")
                    .replace(/,/g, "") || "None";
                this.upVote = $("span.rating-good-nbr").text() || "None";
                this.downVote = $("span.rating-bad-nbr").text() || "None";
                const thumb = $("script")
                    .map((i, el) => {
                    return $(el).text();
                }).get()
                    .filter((el) => el.includes("html5player.setThumbSlideBig"))[0] || "None";
                this.thumbnail = thumb.match(/html5player.setThumbSlideBig\((.*?)\)/)?.[1] || "None";
                this.bigimg = thumb.match(/html5player.setThumbUrl169\((.*?)\)/)?.[1] || "None";
                this.video = thumb.match(/html5player.setVideoUrlHigh\((.*?)\)/)?.[1] || "None";
                this.tags = $("a.is-keyword.btn.btn-default")
                    .map((i, el) => {
                    return $(el).text();
                }).get();
                this.models = $("li.model")
                    .map((i, el) => {
                    return $(el).find("a").attr("href") || "None";
                }).get();
                this.models = this.models.map((el) => el.split("/")[2]);
                this.embed = $("input#copy-video-embed").attr("value") || "None";
                this.embed = this.embed.split("iframe")[1].split(" ")[1].replace(/src=/g, "").replace(/"/g, "") || "None";
            }
        }
        const xv = new XvideosGet();
        const data = {
            success: true,
            data: {
                title: adultcolony.removeHtmlTagWithoutSpace(xv.title),
                id: xv.id,
                image: xv.image,
                duration: adultcolony.secondToMinute(Number(xv.duration)),
                views: adultcolony.removeHtmlTag(xv.views),
                rating: xv.rating,
                uploaded: xv.publish,
                upvoted: xv.upVote,
                downvoted: xv.downVote,
                models: xv.models,
                tags: xv.tags,
            },
            source: xv.link,
            assets: adultcolony.removeAllSingleQuoteOnArray([xv.embed, xv.thumbnail, xv.bigimg, xv.video])
        };
        return data;
    }
    catch (err) {
        const e = err;
        throw Error(e.message);
    }
}
