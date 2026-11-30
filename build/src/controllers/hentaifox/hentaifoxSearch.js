"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchHentaifox = searchHentaifox;
const hentaifoxSearchController_1 = require("../../services/scrapers/hentaifox/hentaifoxSearchController");
const options_1 = __importDefault(require("../../utils/options"));
const logger_1 = require("../../utils/logger");
const modifier_1 = require("../../utils/modifier");
const sorting = ["latest", "popular"];
async function searchHentaifox(req, res) {
    try {
        /**
         * @api {get} /hentaifox/search Search hentaifox
         * @apiName Search hentaifox
         * @apiGroup hentaifox
         * @apiDescription Search doujinshi on hentaifox
         * @apiParam {String} query queryword to search
         * @apiParam {Number} [page=1] Page number
         * @apiParam {String} [sort=latest]
         *
         * @apiSuccessExample {json} Success-Response:
         *    HTTP/1.1 200 OK
         *    HTTP/1.1 400 Bad Request
         *
         * @apiExample {curl} curl
         * curl -i https://adultcolonyapi.site/hentaifox/search?query=yuri
         * curl -i https://adultcolonyapi.site/hentaifox/search?query=yuri&page=2&sort=latest
         *
         * @apiExample {js} JS/TS
         * import axios from "axios"
         *
         * axios.get("https://adultcolonyapi.site/hentaifox/search?query=yuri")
         * .then(res => console.log(res.data))
         * .catch(err => console.error(err))
         *
         * @apiExample {python} Python
         * import aiohttp
         * async with aiohttp.ClientSession() as session:
         *  async with session.get("https://adultcolonyapi.site/hentaifox/search?query=yuri") as resp:
         *    print(await resp.json())
         */
        const query = req.query.query;
        const page = req.query.page || 1;
        const sort = req.query.sort || sorting[0];
        if (!query)
            throw Error("Parameter query is required");
        if (!sorting.includes(sort))
            throw Error("Invalid sort: " + sorting.join(", "));
        const url = `${options_1.default.HENTAIFOX}/search/?q=${query}&sort=${sort}&page=${page}`;
        const data = await (0, hentaifoxSearchController_1.scrapeContent)(url);
        logger_1.logger.info({
            path: req.path,
            query: req.query,
            method: req.method,
            ip: req.ip,
            useragent: req.get("User-Agent")
        });
        res.json(data);
    }
    catch (err) {
        const e = err;
        res.status(400).json((0, modifier_1.maybeError)(false, e.message));
    }
}
