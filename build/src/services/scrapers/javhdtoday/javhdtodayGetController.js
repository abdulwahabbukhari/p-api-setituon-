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
        class JavhdTodayGet {
            title;
            id;
            image;
            genre;
            release_date;
            country;
            tags;
            description;
            embed;
            constructor() {
                this.title =
                    $("div.content-container").find("h1").first().text() || "None";
                this.id = url?.split("/").at(3) || "None";
                this.image =
                    $("div[style='display: inline-grid;']").find("img").attr("src") ||
                        "None";
                // Genre (These are found in the first .col-xs-12.col-sm-6.col-md-8 and represent the genres)
                this.genre =
                    $(".col-xs-12.col-sm-6.col-md-8")
                        .first()
                        .find("a")
                        .map(function () {
                        return $(this).text().trim();
                    })
                        .get() || [];
                // Release Date
                this.release_date =
                    $(".col-xs-12.col-sm-6.col-md-8")
                        .eq(1)
                        .text()
                        .match(/Release Day:\s*(\d{4}-\d{2}-\d{2})/)?.[1]
                        .trim() || "Unknown";
                // Country
                this.country =
                    $(".col-xs-12.col-sm-6.col-md-8 a")
                        .filter(function () {
                        return $(this).attr("href")?.includes("tag/japan-sex") ?? false;
                    })
                        .text()
                        .trim() || "Unknown";
                // Tags (These are in the second .col-xs-12.col-sm-6.col-md-8, following the country info)
                this.tags =
                    $(".col-xs-12.col-sm-6.col-md-8")
                        .last()
                        .find("a")
                        .map(function () {
                        return $(this).text().trim();
                    })
                        .get() || [];
                this.description = $(".description").first().text().trim() || "None";
                this.embed = `${options_1.default.JAVHDTODAY}/embed/${url.split("/").at(3)}`;
            }
        }
        const jt = new JavhdTodayGet();
        const result = {
            success: true,
            data: {
                title: jt.title,
                id: jt.id,
                image: jt.image,
                genre: jt.genre,
                release_date: jt.release_date,
                country: jt.country,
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
