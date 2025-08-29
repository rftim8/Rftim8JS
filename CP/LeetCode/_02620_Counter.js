/**
 * Write a function that accepts an integer n and returns a counter function.
 * This counter function initially returns n and then returns 1 more than the previous value every subsequent time it is called (n, n + 1, n + 2, etc).
 * @param {number} n
 * @return {Function} counter
 */
_02620_Counter();

function _02620_Counter() {
    var createCounter = function (n) {
        let x = n;
        return function () {
            return x++;
        };
    };
    const counter = createCounter(10);
    console.log(counter()); // 10
    console.log(counter()); // 11
    console.log(counter()); // 12
}