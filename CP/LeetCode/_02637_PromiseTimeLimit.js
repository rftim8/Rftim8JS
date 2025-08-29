/**
 * Given an asyncronous function fn and a time t in milliseconds, return a new time limited version of the input function.
 *
 * A time limited function is a function that is identical to the original unless it takes longer than t milliseconds to fullfill.
 * In that case, it will reject with "Time Limit Exceeded".
 * Note that it should reject with a string, not an Error.
 * @param {Function} fn
 * @param {number} t
 * @return {Function}
 */
const timeLimit = function (fn, t) {
    return async function (...args) {
        const original = fn(...args);
        const timeout = new Promise((_, reject) => {
            setTimeout(() => reject("Time Limit Exceeded"), t);
        });
        return Promise.race([original, timeout]);
    };
};
var timeLimit0 = function (fn, t) {
    return async function (...args) {
        return new Promise((x, y) => {
            setTimeout(() => {
                y("Time Limit Exceeded");
            }, t);
            fn(...args).then(x).catch(y);
        });
    };
};
var timeLimit1 = function (fn, t) {
    return async function (...args) {
        return new Promise((resolve, reject) => {
            const timeout = setTimeout(() => {
                reject("Time Limit Exceeded");
            }, t);
            fn(...args)
                .then(resolve)
                .catch(reject)
                .finally(() => clearTimeout(timeout));
        });
    };
};
var timeLimit2 = function (fn, t) {
    return async function (...args) {
        const timeLimitPromise = new Promise((_resolve, reject) => {
            setTimeout(() => reject("Time Limit Exceeded"), t);
        });
        const returnedPromise = fn(...args);
        return Promise.race([timeLimitPromise, returnedPromise]);
    };
};
var timeLimit2 = function (fn, t) {
    return async function (...args) {
        const timeLimitPromise = new Promise((_resolve, reject) => {
            setTimeout(() => reject("Time Limit Exceeded"), t);
        });
        const returnedPromise = fn(...args);
        return Promise.race([timeLimitPromise, returnedPromise]);
    };
};
var timeLimit3 = function (fn, t) {
    return async function (...args) {
        return new Promise(async (resolve, reject) => {
            const timeout = setTimeout(() => {
                reject("Time Limit Exceeded");
            }, t);
            try {
                const result = await fn(...args);
                resolve(result);
            }
            catch (err) {
                reject(err);
            }
            clearTimeout(timeout);
        });
    };
};

_02637_PromiseTimeLimit();

function _02637_PromiseTimeLimit() {
    const limited = timeLimit((t) => new Promise(res => setTimeout(res, t)), 100);
    limited(101).catch(console.log); // "Time Limit Exceeded" at t=100ms
}