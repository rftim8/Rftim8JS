/**
 * Create a class ArrayWrapper that accepts an array of integers in it's constructor. This class should have two features:
 *
 * When two instances of this class are added together with the + operator, the resulting value is the sum of all the elements in both arrays.
 * When the String() function is called on the instance, it will return a comma separated string surrounded by brackets. For example, [1,2,3].
 * @param {number[]} nums
 */
_02695_ArrayWrapper();

function _02695_ArrayWrapper() {
    const obj1 = new ArrayWrapper([1, 2]);
    const obj2 = new ArrayWrapper([3, 4]);
    obj1 + obj2; // 10
    console.log(String(obj1)); // "[1,2]"
    console.log(String(obj2)); // "[3,4]"
}
function ArrayWrapper(nums) {
    this.nums = nums;
}
ArrayWrapper.prototype.valueOf = function () {
    return this.nums.reduce((a, b) => a + b, 0);
};
ArrayWrapper.prototype.toString = function () {
    return "[" + this.nums.join(',') + "]";
};
function ArrayWrapper0(nums) {
    this.nums = nums;
}
ArrayWrapper.prototype.valueOf = function () {
    let sum = 0;
    for (let i = 0; i < this.nums.length; i++) {
        sum += this.nums[i];
    }
    return sum;
};
ArrayWrapper.prototype.toString = function () {
    return "[" + this.nums.join(',') + "]";
};