/**
 * Given an integer array nums, a reducer function fn, and an initial value init, return a reduced array.
 * A reduced array is created by applying the following operation: val = fn(init, nums[0]), val = fn(val, nums[1]), val = fn(val, nums[2]), ...
 * until every element in the array has been processed. The final value of val is returned.
 * If the length of the array is 0, it should return init.
 * Please solve it without using the built-in Array.reduce method.
 * @param {number[]} nums
 * @param {Function} fn
 * @param {number} init
 * @return {number}
 */
var reduce = function (nums, fn, init) {
    for (let i = 0; i < nums.length; i++) {
        init = fn(init, nums[i]);
    }
    return init;
};
var reduce0 = function (nums, fn, init) {
    return nums.reduce((accum, current) => {
        return fn(accum, current);
    }, init);
};
var reduce = function (nums, fn, init) {
    let x = init;
    for (let i = 0; i < nums.length; i++) {
        x = fn(x, nums[i]);
    }
    return x;
};

_02626_ArrayReduceTransformation();

function _02626_ArrayReduceTransformation() {
    let x = [1, 2, 3, 4];
    let y = [];
    function sum(accum, curr) {
        return accum + curr;
    }
    function sum0(accum, curr) {
        return accum + curr * curr;
    }
    function sum1(accum, curr) {
        return 0;
    }
    console.log(reduce(x, sum, 0));
    console.log(reduce(x, sum0, 100));
    console.log(reduce(y, sum1, 25));
}
