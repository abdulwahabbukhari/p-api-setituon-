"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchXhamster = searchXhamster;
const xhamsterSearchController_1 = require("../../services/scrapers/xhamster/xhamsterSearchController");
const options_1 = __importDefault(require("../../utils/options"));
const logger_1 = require("../../utils/logger");
const modifier_1 = require("../../utils/modifier");
async function searchXhamster(req, res) {
    try {
        /**
         * @api {get} /xhamster/search Search xhamster videos
         * @apiName Search xhamster
         * @apiGroup xhamster
         * @apiDescription Search xhamster videos
         * @apiParam {String} key Keyword to search
         * @apiParam {Number} [page=1] Page number
         *
         * @apiSuccessExample {json} Success-Response:
         *    HTTP/1.1 200 OK
         *    HTTP/1.1 400 Bad Request
         *
         * @apiExample {curl} curl
         * curl -i https://adultcolonyapi.site/xhamster/search?key=milf
         * curl -i https://adultcolonyapi.site/xhamster/search?key=milf&page=2
         *
         * @apiExample {js} JS/TS
         * import axios from "axios"
         *
         * axios.get("https://adultcolonyapi.site/xhamster/search?key=milf")
         * .then(res => console.log(res.data))
         * .catch(err => console.error(err))
         *
         * @apiExample {python} Python
         * import aiohttp
         * async with aiohttp.ClientSession() as session:
         *  async with session.get("https://adultcolonyapi.site/xhamster/search?key=milf") as resp:
         *    print(await resp.json())
         */
        const query = req.query.query;
        const page = req.query.page || 1;
        if (!query)
            throw Error("Parameter query is required");
        if (isNaN(Number(page)))
            throw Error("Parameter page must be a number");
        const url = `${options_1.default.XHAMSTER}/search/${(0, modifier_1.spacer)(query)}?page=${page}`;
        const data = await (0, xhamsterSearchController_1.scrapeContent)(url);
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
