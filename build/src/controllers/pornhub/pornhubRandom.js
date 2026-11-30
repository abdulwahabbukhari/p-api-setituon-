"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.randomPornhub = randomPornhub;
const pornhubGetController_1 = require("../../services/scrapers/pornhub/pornhubGetController");
const options_1 = __importDefault(require("../../utils/options"));
const logger_1 = require("../../utils/logger");
const modifier_1 = require("../../utils/modifier");
async function randomPornhub(req, res) {
    try {
        /**
         * @api {get} /pornhub/random Random pornhub video
         * @apiName Random pornhub
         * @apiGroup pornhub
         * @apiDescription Gets random pornhub video
         *
         * @apiSuccessExample {json} Success-Response:
         *   HTTP/1.1 200 OK
         *   HTTP/1.1 400 Bad Request
         *
         * @apiExample {curl} curl
         * curl -i https://adultcolonyapi.site/pornhub/random
         *
         * @apiExample {js} JS/TS
         * import axios from "axios"
         *
         * axios.get("https://adultcolonyapi.site/pornhub/random")
         * .then(res => console.log(res.data))
         * .catch(err => console.error(err))
         *
         * @apiExample {python} Python
         * import aiohttp
         * async with aiohttp.ClientSession() as session:
         *  async with session.get("https://adultcolonyapi.site/pornhub/random") as resp:
         *    print(await resp.json())
         *
         */
        const url = `${options_1.default.PORNHUB}/video/random`;
        const data = await (0, pornhubGetController_1.scrapeContent)(url);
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
