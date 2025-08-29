/**
 * Given an integer array arr and a filtering function fn, return a new array with a fewer or equal number of elements.
 * The returned array should only contain elements where fn(arr[i], i) evaluated to a truthy value.
 * Please solve it without the built-in Array.filter method.
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */
var filter = function (arr, fn) {
    let x = [];
    for (let i = 0; i < arr.length; i++) {
        if (fn(arr[i], i))
            x.push(arr[i]);
    }
    return x;
};
var filter0 = function (arr, fn) {
    return arr.filter((n, i) => fn(n, i));
};

_02634_FilterElementsFromArray();

function _02634_FilterElementsFromArray() {
    let y = [0, 10, 20, 30];
    let x = [-2, -1, 0, 1, 2];
    function greaterThan10(n) {
        return n > 10 ? n : null;
    }
    function firstIndex(n, i) {
        return i == 0;
    }
    function plusOne(n) {
        return n + 1;
    }
    console.log(filter(x, greaterThan10));
    x = [-2, -1, 0, 1, 2];
    console.log(filter(x, firstIndex));
    x = [-2, -1, 0, 1, 2];
    console.log(filter(x, plusOne));
}
