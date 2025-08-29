/**
 * Write code that enhances all arrays such that you can call the array.groupBy(fn) method on any array and it will return a grouped version of the array.
 *
 * A grouped array is an object where each key is the output of fn(arr[i]) and each value is an array containing all items in the original array with that key.
 *
 * The provided callback fn will accept an item in the array and return a string key.
 *
 * The order of each value list should be the order the items appear in the array. Any order of keys is acceptable.
 *
 * Please solve it without lodash's _.groupBy function.
 */
Array.prototype.groupBy = function (fn) {
    const obj = {};
    for (const item of this) {
        const key = fn(item);
        if (key in obj)
            obj[key].push(item);
        else
            obj[key] = [item];
    }
    return obj;
};
Array.prototype.groupBy0 = function (fn) {
    return this.reduce((accum, item) => {
        const key = fn(item);
        accum[key] ||= [];
        accum[key].push(item);
        return accum;
    }, {});
};

_02631_GroupBy();

function _02631_GroupBy() {
    console.log([1, 2, 3].groupBy(String)); // {"1":[1],"2":[2],"3":[3]}
    console.log([
        { "id": "1" },
        { "id": "1" },
        { "id": "2" }
    ].groupBy(String));
    console.log([
        [1, 2, 3],
        [1, 3, 5],
        [1, 5, 9]
    ].groupBy(String));
}
