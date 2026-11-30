"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getXnxx = getXnxx;
const xnxxGetController_1 = require("../../services/scrapers/xnxx/xnxxGetController");
const options_1 = __importDefault(require("../../utils/options"));
const logger_1 = require("../../utils/logger");
const modifier_1 = require("../../utils/modifier");
async function getXnxx(req, res) {
    try {
        const id = req.query.id;
        if (!id)
            throw Error("Parameter id is required");
        /**
         * @api {get} /xnxx/get?id=:id Get xnxx
         * @apiName Get xnxx
         * @apiGroup xnxx
         * @apiDescription Get a xnxx video based on id
         *
         * @apiParam {String} id Video ID
         *
         * @apiSuccessExample {json} Success-Response:
         *   HTTP/1.1 200 OK
         *   HTTP/1.1 400 Bad Request
         *
         * @apiExample {curl} curl
         * curl -i https://adultcolonyapi.site/xnxx/get?id=video-1e4w5d28/jerk_of_instruction_joi_porn_-_pornstar
         *
         * @apiExample {js} JS/TS
         * import axios from "axios"
         *
         * axios.get("https://adultcolonyapi.site/xnxx/get?id=video-1e4w5d28/jerk_of_instruction_joi_porn_-_pornstar")
         * .then(res => console.log(res.data))
         * .catch(err => console.error(err))
         *
         * @apiExample {python} Python
         * import aiohttp
         * async with aiohttp.ClientSession() as session:
         *  async with session.get("https://adultcolonyapi.site/xnxx/get?id=video-1e4w5d28/jerk_of_instruction_joi_porn_-_pornstar") as resp:
         *    print(await resp.json())
         */
        const url = `${options_1.default.XNXX}/${id}`;
        const data = await (0, xnxxGetController_1.scrapeContent)(url);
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
