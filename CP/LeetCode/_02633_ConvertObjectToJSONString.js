/**
 * Given an object, return a valid JSON string of that object.
 * You may assume the object only inludes strings, integers, arrays, objects, booleans, and null.
 * The returned string should not include extra spaces.
 * The order of keys should be the same as the order returned by Object.keys().
 *
 * Please solve it without using the built-in JSON.stringify method.
 */
_02633_ConvertObjectToJSONString();

function _02633_ConvertObjectToJSONString() {
    console.log(jsonStringify({ "x": 1, "y": 2 }));
}
function jsonStringify(object) {
    if (object === null) {
        return 'null';
    }
    if (Array.isArray(object)) {
        const elements = object.map((element) => jsonStringify(element));
        return `[${elements.join(',')}]`;
    }
    if (typeof object === 'object') {
        const keys = Object.keys(object);
        const keyValuePairs = keys.map((key) => `"${key}":${jsonStringify(object[key])}`);
        return `{${keyValuePairs.join(',')}}`;
    }
    if (typeof object === 'string') {
        return `"${object}"`;
    }
    return String(object);
}
function jsonStringify0(object) {
    switch (typeof object) {
        case 'object':
            if (Array.isArray(object)) {
                const elements = object.map((element) => jsonStringify(element));
                return `[${elements.join(',')}]`;
            }
            else if (object) {
                const keys = Object.keys(object);
                const keyValuePairs = keys.map((key) => `"${key}":${jsonStringify(object[key])}`);
                return `{${keyValuePairs.join(',')}}`;
            }
            else {
                return 'null';
            }
        case 'boolean':
        case 'number':
            return `${object}`;
        case 'string':
            return `"${object}"`;
        default:
            return '';
    }
}
function jsonStringify1(object) {
    return typeof object === 'string' ? '"' + object + '"' :
        object === null || typeof object !== 'object' ? object :
            Array.isArray(object) ? '[' + object.reduce((acc, x) => acc + jsonStringify(x) + ',', '').slice(0, -1) + ']' :
                '{' + Object.entries(object).reduce((acc, x) => acc + jsonStringify(x[0]) + ':' + jsonStringify(x[1]) + ',', '').slice(0, -1) + '}';
}
;
const jsonStringify2 = (object) => {
    return JSON.stringify(object);
};