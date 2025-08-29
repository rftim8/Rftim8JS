/**
 * You are given a 0-indexed integer array nums and a positive integer k.
 *
 * You can apply the following operation on the array any number of times:
 *
 * Choose any subarray of size k from the array and decrease all its elements by 1.
 * Return true if you can make all the array elements equal to 0, or false otherwise.
 *
 * A subarray is a contiguous non-empty part of an array.
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
_02772_ApplyOperationsToMakeAllArrayElementsEqualToZero();

function _02772_ApplyOperationsToMakeAllArrayElementsEqualToZero() {
    console.log(checkArray([2, 2, 3, 1, 1, 0], 3));
    console.log(checkArray([1, 3, 1, 1], 2));
}
function checkArray(nums, k) {
    var n = nums.length;
    var diff = Array(n).fill(0);
    var sum = 0;
    for (var i = 0; i < n; i++) {
        if (i >= k)
            sum -= diff[i - k];
        var change = nums[i] - sum;
        if (change < 0)
            return false;
        diff[i] = change;
        sum += change;
    }
    for (var i = n - k + 1; i < n; i++) {
        sum -= diff[i - 1];
        if (sum != 0)
            return false;
    }
    return true;
}

function checkArray0(a, k) {
    let cur = 0;
    for (let i = 0; i < a.length; i++) {
        if (a[i] < cur)
            return false;
        a[i] -= cur;
        cur += a[i];
        if (i - k + 1 >= 0)
            cur -= a[i - k + 1];
    }
    return cur ? false : true;
}
