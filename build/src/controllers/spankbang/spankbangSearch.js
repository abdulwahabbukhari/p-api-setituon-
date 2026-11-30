"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchSpankBang = searchSpankBang;
const spankbangSearchController_1 = require("../../services/scrapers/spankbang/spankbangSearchController");
const options_1 = __importDefault(require("../../utils/options"));
const logger_1 = require("../../utils/logger");
const modifier_1 = require("../../utils/modifier");
async function searchSpankBang(req, res) {
    try {
        /**
         * @api {get} /spankbang/search Search spankbang videos
         * @apiName Search spankbang
         * @apiGroup spankbang
         * @apiDescription Search spankbang videos
         * @apiParam {String} key Keyword to search
         * @apiParam {Number} [page=0] Page number
         *
         * @apiSuccessExample {json} Success-Response:
         *    HTTP/1.1 200 OK
         *    HTTP/1.1 400 Bad Request
         *
         * @apiExample {curl} curl
         * curl -i https://adultcolonyapi.site/spankbang/search?key=milf
         * curl -i https://adultcolonyapi.site/spankbang/search?key=milf&page=2
         *
         * @apiExample {js} JS/TS
         * import axios from "axios"
         *
         * axios.get("https://adultcolonyapi.site/spankbang/search?key=milf")
         * .then(res => console.log(res.data))
         * .catch(err => console.error(err))
         *
         * @apiExample {python} Python
         * import aiohttp
         * async with aiohttp.ClientSession() as session:
         *  async with session.get("https://adultcolonyapi.site/spankbang/search?key=milf") as resp:
         *    print(await resp.json())
         */
        const query = req.query.query;
        const page = req.query.page || 1;
        if (!query)
            throw Error("Parameter query is required");
        if (isNaN(Number(page)))
            throw Error("Parameter page must be a number");
        const url = `${options_1.default.SPANKBANG}/s/${(0, modifier_1.spacer)(query)}/${page}/`;
        const data = await (0, spankbangSearchController_1.scrapeContent)(url);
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
