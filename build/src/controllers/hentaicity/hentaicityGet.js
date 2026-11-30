"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getHentaiCity = getHentaiCity;
const hentaicityGetController_1 = require("../../services/scrapers/hentaicity/hentaicityGetController");
const options_1 = __importDefault(require("../../utils/options"));
const logger_1 = require("../../utils/logger");
const modifier_1 = require("../../utils/modifier");
async function getHentaiCity(req, res) {
    try {
        const id = req.query.id;
        if (!id)
            throw Error("Parameter id is required");
        /**
         * @api {get} /hentaicity/get?id=:id Get xhamster
         * @apiName Get xhamster
         * @apiGroup xhamster
         * @apiDescription Get a xhamster video based on id
         *
         * @apiParam {String} id Video ID
         *
         * @apiSuccessExample {json} Success-Response:
         *   HTTP/1.1 200 OK
         *   HTTP/1.1 400 Bad Request
         *
         * @apiExample {curl} curl
         * curl -i https://adultcolonyapi.site/hentaicity/get?id=my-admired-female-boss-is-being-fucked-busty-hentai-boss-railed-by-stud-in-front-of-ntr-friend-LWWqfdUGIrL.html
         *
         * @apiExample {js} JS/TS
         * import axios from "axios"
         *
         * axios.get("https://adultcolonyapi.site/hentaicity/get?id=my-admired-female-boss-is-being-fucked-busty-hentai-boss-railed-by-stud-in-front-of-ntr-friend-LWWqfdUGIrL.html")
         * .then(res => console.log(res.data))
         * .catch(err => console.error(err))
         *
         * @apiExample {python} Python
         * import aiohttp
         * async with aiohttp.ClientSession() as session:
         *  async with session.get("https://adultcolonyapi.site/hentaicity/get?id=my-admired-female-boss-is-being-fucked-busty-hentai-boss-railed-by-stud-in-front-of-ntr-friend-LWWqfdUGIrL.html") as resp:
         *    print(await resp.json())
         */
        console.log(id);
        const url = `${options_1.default.HENTAICITY}/video/${id}`;
        const data = await (0, hentaicityGetController_1.scrapeContent)(url);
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
