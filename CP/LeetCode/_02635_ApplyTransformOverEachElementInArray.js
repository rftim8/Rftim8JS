/**
 * Given an integer array arr and a mapping function fn, return a new array with a transformation applied to each element.
 * The returned array should be created such that returnedArray[i] = fn(arr[i], i).
 * Please solve it without the built-in Array.map method.
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */
var map = function (arr, fn) {
    let x = [];
    for (let i = 0; i < arr.length; i++) {
        x[i] = fn(arr[i], i);
    }
    return x;
};
var map0 = function (arr, fn) {
    for (let i = 0; i < arr.length; i++) {
        arr[i] = fn(arr[i], i);
    }
    return arr;
};
var map1 = function (arr, fn) {
    return arr.reduce((acc, it, idx) => {
        return [...acc, fn(it, idx)];
    }, []);
};

_02635_ApplyTransformOverEachElementInArray();

function _02635_ApplyTransformOverEachElementInArray() {
    let arr = [1, 2, 3];
    function plusone(n) {
        return n + 1;
    }
    function plusI(n, i) {
        return n + i;
    }
    function constant() {
        return 42;
    }
    console.log(map(arr, plusone));
    console.log(map(arr, plusI));
    console.log(map(arr, constant));
}
