"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchJavhdToday = searchJavhdToday;
const javhdtodaySearchController_1 = require("../../services/scrapers/javhdtoday/javhdtodaySearchController");
const options_1 = __importDefault(require("../../utils/options"));
const logger_1 = require("../../utils/logger");
const modifier_1 = require("../../utils/modifier");
async function searchJavhdToday(req, res) {
    try {
        /**
         * @api {get} /javhdtoday/search Search javhdtoday videos
         * @apiName Search javhdtoday
         * @apiGroup javhdtoday
         * @apiDescription Search javhdtoday videos
         * @apiParam {String} query queryword to search
         * @apiParam {Number} [page=0] Page number
         *
         * @apiSuccessExample {json} Success-Response:
         *    HTTP/1.1 200 OK
         *    HTTP/1.1 400 Bad Request
         *
         * @apiExample {curl} curl
         * curl -i hhttps://adultcolonyapi.site/javhdtoday/search?query=MIST-467
         * curl -i hhttps://adultcolonyapi.site/javhdtoday/search?query=MIST-467&page=2
         *
         * @apiExample {js} JS/TS
         * import axios from "axios"
         *
         * axios.get("hhttps://adultcolonyapi.site/javhdtoday/search?query=MIST-467")
         * .then(res => console.log(res.data))
         * .catch(err => console.error(err))
         *
         * @apiExample {python} Python
         * import aiohttp
         * async with aiohttp.ClientSession() as session:
         *  async with session.get("hhttps://adultcolonyapi.site/javhdtoday/search?query=MIST-467") as resp:
         *    print(await resp.json())
         */
        const query = req.query.query;
        const page = req.query.page || 1;
        if (!query)
            throw Error("Parameter query is required");
        if (isNaN(Number(page)))
            throw Error("Parameter page must be a number");
        const url = `${options_1.default.JAVHDTODAY}/search/video/?s=${(0, modifier_1.spacer)(query)}&page=${page}`;
        console.log(url);
        const data = await (0, javhdtodaySearchController_1.scrapeContent)(url);
        logger_1.logger.info({
            path: req.path,
            query: req.query,
            method: req.method,
            ip: req.ip,
            useragent: req.get("User-Agent"),
        });
        res.json(data);
    }
    catch (err) {
        const e = err;
        res.status(400).json((0, modifier_1.maybeError)(false, e.message));
    }
}
