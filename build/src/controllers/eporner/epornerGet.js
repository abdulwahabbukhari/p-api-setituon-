"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEporner = getEporner;
const epornerGetController_1 = require("../../services/scrapers/eporner/epornerGetController");
const options_1 = __importDefault(require("../../utils/options"));
const logger_1 = require("../../utils/logger");
const modifier_1 = require("../../utils/modifier");
async function getEporner(req, res) {
    try {
        const id = req.query.id;
        if (!id)
            throw Error("Parameter id is required");
        /**
         * @api {get} /eporner/get?id=:id Get eporner
         * @apiName Get eporner
         * @apiGroup eporner
         * @apiDescription Get a eporner video based on id
         *
         * @apiParam {String} id Video ID
         *
         * @apiSuccessExample {json} Success-Response:
         *   HTTP/1.1 200 OK
         *   HTTP/1.1 400 Bad Request
         *
         * @apiExample {curl} curl
         * curl -i https://adultcolonyapi.site/eporner/get?id=videos/horny-makima-tests-new-toy-and-cums-intensely-xhAa5wx
         *
         * @apiExample {js} JS/TS
         * import axios from "axios"
         *
         * axios.get("https://adultcolonyapi.site/eporner/get?id=videos/horny-makima-tests-new-toy-and-cums-intensely-xhAa5wx")
         * .then(res => console.log(res.data))
         * .catch(err => console.error(err))
         *
         * @apiExample {python} Python
         * import aiohttp
         * async with aiohttp.ClientSession() as session:
         *  async with session.get("https://adultcolonyapi.site/eporner/get?id=videos/horny-makima-tests-new-toy-and-cums-intensely-xhAa5wx") as resp:
         *    print(await resp.json())
         */
        console.log(id);
        const url = `${options_1.default.EPORNER}/${id}`;
        console.log(url);
        const data = await (0, epornerGetController_1.scrapeContent)(url);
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
