"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchPornhub = searchPornhub;
const pornhubSearchController_1 = require("../../services/scrapers/pornhub/pornhubSearchController");
const options_1 = __importDefault(require("../../utils/options"));
const logger_1 = require("../../utils/logger");
const modifier_1 = require("../../utils/modifier");
const sorting = ["mr", "mv", "tr", "lg"];
async function searchPornhub(req, res) {
    try {
        /**
         * @api {get} /pornhub/search Search pornhub videos
         * @apiName Search pornhub
         * @apiGroup pornhub
         * @apiDescription Search pornhub videos
         * @apiParam {String} query queryword to search
         * @apiParam {Number} [page=1] Page number
         * @apiParam {String} [sort=mr] Sort by
         *
         * @apiSuccessExample {json} Success-Response:
         *    HTTP/1.1 200 OK
         *    HTTP/1.1 400 Bad Request
         *
         * @apiExample {curl} curl
         * curl -i https://adultcolonyapi.site/pornhub/search?query=milf
         * curl -i https://adultcolonyapi.site/pornhub/search?query=milf&page=2&sort=mr
         *
         * @apiExample {js} JS/TS
         * import axios from "axios"
         *
         * axios.get("https://adultcolonyapi.site/pornhub/search?query=milf")
         * .then(res => console.log(res.data))
         * .catch(err => console.error(err))
         *
         * @apiExample {python} Python
         * import aiohttp
         * async with aiohttp.ClientSession() as session:
         *  async with session.get("https://adultcolonyapi.site/pornhub/search?query=milf") as resp:
         *    print(await resp.json())
         */
        const query = req.query.query;
        const page = req.query.page || 1;
        const sort = req.query.sort;
        if (!query)
            throw Error("Parameter query is required");
        if (isNaN(Number(page)))
            throw Error("Parameter page must be a number");
        const url = `${options_1.default.PORNHUB}/video/search?search=${(0, modifier_1.spacer)(query)}&page=${page}`;
        const data = await (0, pornhubSearchController_1.scrapeContent)(url);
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
