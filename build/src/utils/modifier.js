"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isNumeric = void 0;
exports.spacer = spacer;
exports.maybeError = maybeError;
exports.timeAgo = timeAgo;
/**
 * Auto space on url
 * @param str the string to be spaced
 * @returns string
 */
function spacer(str) {
    return str.replace(/\s/g, "+");
}
/**
 * Error handler
 * @param success when success is false, it will return error
 * @param message error message
 * @returns object
 */
function maybeError(success, message) {
    return { success, message };
}
/**
 * Check if string is numeric
 * @param val
 * @returns boolean
 */
const isNumeric = (val) => {
    return !isNaN(Number(val));
};
exports.isNumeric = isNumeric;
function timeAgo(input) {
    const date = new Date(input);
    const formatter = new Intl.RelativeTimeFormat("en");
    const ranges = {
        years: 3600 * 24 * 365,
        months: 3600 * 24 * 30,
        weeks: 3600 * 24 * 7,
        days: 3600 * 24,
        hours: 3600,
        minutes: 60,
        seconds: 1
    };
    const secondsElapsed = (date.getTime() - Date.now()) / 1000;
    for (const key in ranges) {
        if (ranges[key] < Math.abs(secondsElapsed)) {
            const delta = secondsElapsed / ranges[key];
            return formatter.format(Math.round(delta), key);
        }
    }
}
