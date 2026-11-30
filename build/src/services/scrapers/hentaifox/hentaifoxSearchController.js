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
        const title = $("h2.g_title")
            .map((i, abc) => {
            return $(abc).text();
        })
            .get();
        const link = $("h2.g_title")
            .map((i, abc) => {
            //return number only
            return $(abc)?.children("a")?.attr("href")?.split("/")[2];
        })
            .get();
        const category = $("h3.g_cat")
            .map((i, abc) => {
            return $(abc)?.children("a")?.attr("href")?.split("/")[2];
        })
            .get();
        const imgSrc = $("img")
            .map((i, el) => $(el).attr("data-cfsrc"))
            .get();
        const imgSrcClean = imgSrc.slice(0, imgSrc.length - 1);
        const imagesSrc = $("div.inner_thumb")
            .map((i, el) => $(el).find("img").attr("data-src"))
            .get();
        const content = [];
        for (const abc of title) {
            const objectData = {
                title: title[title.indexOf(abc)],
                cover: imgSrcClean[title.indexOf(abc)],
                id: parseInt(link[title.indexOf(abc)]),
                language: "Translated",
                category: category[title.indexOf(abc)],
                image: imagesSrc[title.indexOf(abc)],
                link: `${options_1.default.HENTAIFOX}/gallery/${link[title.indexOf(abc)]}`,
            };
            content.push(objectData);
        }
        if (content.length === 0)
            throw Error("No result found");
        const data = {
            success: true,
            data: content.filter((con) => con.category !== ""),
            page: Number(url.split("&page=")[1]),
            sort: url.split("&sort=")[1].split("&")[0],
            source: url,
        };
        return data;
    }
    catch (err) {
        const e = err;
        throw Error(e.message);
    }
}
