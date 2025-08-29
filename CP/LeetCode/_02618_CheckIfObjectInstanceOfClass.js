/**
 * Write a function that checks if a given value is an instance of a given class or superclass.
 * For this problem, an object is considered an instance of a given class if that object has access to that class's methods.
 *
 * There are no constraints on the data types that can be passed to the function.
 * For example, the value or the class could be undefined.
 */
_02618_CheckIfObjectInstanceOfClass();

function _02618_CheckIfObjectInstanceOfClass() {
    console.log(checkIfInstanceOf(new Date(), Date)); // true
}
function checkIfInstanceOf(obj, classFunction) {
    if (obj === null || obj === undefined || typeof classFunction !== "function")
        return false;
    let currPotentialPrototype = Object.getPrototypeOf(obj);
    while (currPotentialPrototype !== null) {
        if (currPotentialPrototype === classFunction.prototype)
            return true;
        currPotentialPrototype = Object.getPrototypeOf(currPotentialPrototype);
    }
    return false;
}
;
function checkIfInstanceOf0(obj, classFunction) {
    if (obj === null || obj === undefined || typeof classFunction !== "function")
        return false;
    let inputObj = obj;
    if (typeof obj !== "object") {
        inputObj = Object(obj); // Make sure it's an object so instanceof has direct access to the constructor function
    }
    return inputObj instanceof classFunction;
}
;