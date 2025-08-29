/**
 * Given a multi-dimensional array arr and a depth n, return a flattened version of that array.
 *
 * A multi-dimensional array is a recursive data structure that contains integers or other multi-dimensional arrays.
 *
 * A flattened array is a version of that array with some or all of the sub-arrays removed and replaced with the actual elements in that sub-array.
 * This flattening operation should only be done if the current depth of nesting is less than n.
 * The depth of the elements in the first array are considered to be 0.
 *
 * Please solve it without the built-in Array.flat method.
 */
const flat = function (arr, n) {
    const stack = arr.map((item) => [item, n]);
    const res = [];
    while (stack.length > 0) {
        const [item, depth] = stack.pop();
        if (Array.isArray(item) && depth > 0) {
            stack.push(...item.map((el) => [el, depth - 1]));
        }
        else {
            res.push(item);
        }
    }
    return res.reverse();
};
const flat0 = function (arr, n) {
    let nestedArrayElement = true;
    let queue;
    let depth = 0;
    while (nestedArrayElement && depth < n) {
        nestedArrayElement = false;
        queue = [];
        for (let i = 0; i < arr.length; i++) {
            if (Array.isArray(arr[i])) {
                queue.push(...arr[i]);
                nestedArrayElement = true;
            }
            else {
                queue.push(arr[i]);
            }
        }
        arr = [...queue];
        depth++;
    }
    return arr;
};


var flat1 = function (arr, n) {
    let res = [];
    const flattening = (nums, l) => {
        for (const num of nums) {
            if (Array.isArray(num) && l > 0 && l <= n) {
                flattening(num, l - 1);
            }
            else {
                res.push(num);
            }
        }
    };
    flattening(arr, n);
    return res;
};

_02625_FlattenDeeplyNestedArray();

function _02625_FlattenDeeplyNestedArray() {
    console.log(flat([1, 2, 3, [4, 5, 6], [7, 8, [9, 10, 11], 12], [13, 14, 15]], 0));
    console.log(flat([1, 2, 3, [4, 5, 6], [7, 8, [9, 10, 11], 12], [13, 14, 15]], 1));
    console.log(flat([[1, 2, 3], [4, 5, 6], [7, 8, [9, 10, 11], 12], [13, 14, 15]], 2));
}
