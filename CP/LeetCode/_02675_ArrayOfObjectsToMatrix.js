/**
 * Write a function that converts an array of objects arr into a matrix m.
 *
 * arr is an array of objects or arrays.
 * Each item in the array can be deeply nested with child arrays and child objects.
 * It can also contain numbers, strings, booleans, and null values.
 *
 * The first row m should be the column names.
 * If there is no nesting, the column names are the unique keys within the objects.
 * If there is nesting, the column names are the respective paths in the object separated by ".".
 *
 * Each of the remaining rows corresponds to an object in arr.
 * Each value in the matrix corresponds to a value in an object.
 * If a given object doesn't contain a value for a given column, the cell should contain an empty string "".
 *
 * The colums in the matrix should be in lexographically ascending order.
 */
_02675_ArrayOfObjectsToMatrix();

function _02675_ArrayOfObjectsToMatrix() {
    console.log(jsonToMatrix([{ "b": 1, "a": 2 }, { "b": 3, "a": 4 }]));
    console.log(jsonToMatrix([{ "a": 1, "b": 2 }, { "c": 3, "d": 4 }, {}]));
    console.log(jsonToMatrix([{ "a": { "b": 1, "c": 2 } }, { "a": { "b": 3, "d": 4 } }]));
}
function jsonToMatrix(arr) {
    const isObject = (elem) => elem instanceof Object;
    const getSub = (obj) => {
        const map = new Map();
        const setMap = (elem, preKey) => {
            if (!isObject(elem)) {
                map.set(preKey, elem);
                return;
            }
            const subMap = getSub(elem);
            for (const entry of subMap.entries()) {
                const symbol = `${preKey}.${entry[0]}`;
                map.set(symbol, entry[1]);
            }
        };
        if (Array.isArray(obj)) {
            for (let i = 0; i < obj.length; i++) {
                setMap(obj[i], `${i}`);
            }
        }
        else {
            for (const key of Object.keys(obj)) {
                setMap(obj[key], key);
            }
        }
        return map;
    };
    const map = getSub(arr);
    const set = new Set();
    for (const key of map.keys()) {
        const i = key.indexOf('.');
        const symbol = key.slice(i + 1);
        set.add(symbol);
    }
    const keys = [...set].sort((a, b) => a < b ? -1 : 1);
    const len = arr.length;
    const matrix = [keys];
    for (let i = 1; i <= len; i++) {
        if (keys.length === 0) {
            matrix[i] = [];
            continue;
        }
        for (let j = 0; j < keys.length; j++) {
            const key = `${i - 1}.${keys[j]}`;
            if (!matrix[i]) {
                matrix[i] = [];
            }
            matrix[i][j] = map.has(key) ? map.get(key) : "";
        }
    }
    return matrix;
}
function jsonToMatrix0(arr) {
    const isObject = (x) => (x !== null && typeof x === 'object');
    const getKeys = (arg) => {
        if (!isObject(arg))
            return [''];
        return Object.keys(arg).reduce((acc, curr) => {
            return (acc.push(...getKeys(arg[curr]).map((x) => x ? `${curr}.${x}` : curr)), acc);
        }, []);
    };
    const keys = [...arr.reduce((acc, curr) => {
            getKeys(curr).forEach((k) => acc.add(k));
            return acc;
        }, new Set())].sort();
    const getValue = (obj, path) => {
        const paths = path.split('.');
        let i = 0;
        let value = obj;
        while (i < paths.length) {
            if (!isObject(value))
                break;
            value = value[paths[i++]];
        }
        if (i < paths.length || isObject(value) || value === undefined)
            return '';
        return value;
    };
    const matrix = [keys];
    arr.forEach((obj) => {
        matrix.push(keys.map((key) => getValue(obj, key)));
    });
    return matrix;
}