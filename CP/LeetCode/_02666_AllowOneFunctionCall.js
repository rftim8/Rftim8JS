/**
 * Given a function fn, return a new function that is identical to the original function except that it ensures fn is called at most once.
 * The first time the returned function is called, it should return the same result as fn.
 * Every subsequent time it is called, it should return undefined.
 * @param {Function} fn
 * @return {Function}
 */
var once = function (fn) {
    let x = false;
    return function (...args) {
        if (x)
            return undefined;
        x = true;
        return fn(...args);
    };
};

_02666_AllowOneFunctionCall();

function _02666_AllowOneFunctionCall() {
    let fn = (a, b, c) => (a + b + c);
    let onceFn = once(fn);
    console.log(onceFn(1, 2, 3)); // 6
    console.log(onceFn(2, 3, 6)); // returns undefined without calling fn
}
