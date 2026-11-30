"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.scrapeContent = scrapeContent;
const cheerio_1 = require("cheerio");
const AdultColony_1 = __importDefault(require("../../../AdultColony"));
const options_1 = __importDefault(require("../../../utils/options"));
const janda = new AdultColony_1.default();
async function scrapeContent(url) {
    try {
        const res = await janda.fetchBody(url);
        const $ = (0, cheerio_1.load)(res);
        const id = parseInt($("a.g_button")?.attr("href")?.split("/")[2] || "");
        const category = $("a.tag_btn")
            .map((i, abc) => {
            return $(abc)?.text()?.replace(/[0-9]/g, "").trim();
        })
            .get();
        const imgSrc = $("img")
            .map((i, el) => $(el).attr("data-src"))
            .get();
        const parameterImg2 = imgSrc[0].split("/").slice(0, 5).join("/");
        const extensionImg = `.${imgSrc[0].split(".").slice(-1)[0]}`;
        const info = $("span.i_text.pages")
            .map((i, abc) => {
            return $(abc).text();
        })
            .get();
        const pageCount = parseInt(info[0].replace(/[^0-9]/g, ""));
        const image = [];
        for (let i = 0; i < Number(pageCount); i++) {
            image.push(`${parameterImg2}/${i + 1}${extensionImg}`);
        }
        const titleInfo = $("div.info").children("h1").text();
        const objectData = {
            title: titleInfo,
            id: id,
            tags: category,
            type: extensionImg,
            total: pageCount,
            image: image,
        };
        const data = {
            success: true,
            data: objectData,
            source: `${options_1.default.HENTAIFOX}/gallery/${id}/`,
        };
        return data;
    }
    catch (err) {
        const e = err;
        throw Error(e.message);
    }
}
