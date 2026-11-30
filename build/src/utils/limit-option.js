"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.slow = exports.limiter = void 0;
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const express_slow_down_1 = __importDefault(require("express-slow-down"));
const limiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5000000000, // insane high limit, basically unlimited
    message: "Too nasty, please slow down",
    standardHeaders: true, // ✅ good for frontends
    legacyHeaders: false, // ✅ recommended
});
exports.limiter = limiter;
const slow = (0, express_slow_down_1.default)({
    windowMs: 15 * 60 * 1000, // 15 minutes
    delayAfter: 50, // allow 50 requests without delay
    delayMs: () => 100, // 👈 MUST be a function now
    maxDelayMs: 1000, // max 1 second delay
});
exports.slow = slow;
