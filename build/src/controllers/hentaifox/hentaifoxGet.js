"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getHentaifox = getHentaifox;
const hentaifoxGetController_1 = require("../../services/scrapers/hentaifox/hentaifoxGetController");
const options_1 = __importDefault(require("../../utils/options"));
const logger_1 = require("../../utils/logger");
const modifier_1 = require("../../utils/modifier");
async function getHentaifox(req, res) {
    try {
        const book = req.query.book;
        if (!book)
            throw Error("Parameter book is required");
        if (!(0, modifier_1.isNumeric)(book))
            throw Error("Parameter book must be number");
        /**
         * @api {get} /hentaifox/get?book=:book Get hentaifox
         * @apiName Get hentaifox
         * @apiGroup hentaifox
         * @apiDescription Get a doujinshi on hentaifox based on id
         *
         * @apiParam {Number} book Book ID
         *
         * @apiSuccessExample {json} Success-Response:
         *   HTTP/1.1 200 OK
         *   HTTP/1.1 400 Bad Request
         *
         * @apiExample {curl} curl
         * curl -i https://adultcolonyapi.site/hentaifox/get?book=123
         *
         * @apiExample {js} JS/TS
         * import axios from "axios"
         *
         * axios.get("https://adultcolonyapi.site/hentaifox/get?book=123")
         * .then(res => console.log(res.data))
         * .catch(err => console.error(err))
         *
         * @apiExample {python} Python
         * import aiohttp
         * async with aiohttp.ClientSession() as session:
         *  async with session.get("https://adultcolonyapi.site/hentaifox/get?book=123") as resp:
         *    print(await resp.json())
         */
        const url = `${options_1.default.HENTAIFOX}/gallery/${book}/`;
        const data = await (0, hentaifoxGetController_1.scrapeContent)(url);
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
