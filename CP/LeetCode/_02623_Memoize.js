/**
 * Given a function fn, return a memoized version of that function.
 *
 * A memoized function is a function that will never be called twice with the same inputs. Instead it will return a cached value.
 *
 * You can assume there are 3 possible input functions: sum, fib, and factorial.
 *
 * sum accepts two integers a and b and returns a + b.
 * fib accepts a single integer n and returns 1 if n <= 1 or fib(n - 1) + fib(n - 2) otherwise.
 * factorial accepts a single integer n and returns 1 if n <= 1 or factorial(n - 1) * n otherwise.
 * @param {Function} fn
 */
_02623_Memoize();

function _02623_Memoize() {
    let callCount = 0;
    const memoizedFn = memoize(function (a, b) {
        callCount += 1;
        return a + b;
    });
    console.log(memoizedFn(2, 3)); // 5
    console.log(memoizedFn(2, 3)); // 5
    console.log(callCount); // 1 
}
function memoize(fn) {
    const cache = {};
    return function (...args) {
        let key = args.join(',');
        if (key in cache)
            return cache[key];
        const out = fn(...args);
        cache[key] = out;
        return out;
    };
}
function memoize0(fn) {
    const cache = new Map();
    return function () {
        const n = arguments[0] + (arguments[1] ? arguments[1] * 1e6 : 0);
        const result = cache.get(n);
        if (result !== undefined)
            return result;
        const evaluatedValue = fn.apply(null, arguments);
        cache.set(n, evaluatedValue);
        return evaluatedValue;
    };
}