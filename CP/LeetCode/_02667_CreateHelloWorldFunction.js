/**
 * Write a function createHelloWorld. It should return a new function that always returns "Hello World".
 * @return {Function}
 */
_02667_CreateHelloWorldFunction();

function _02667_CreateHelloWorldFunction() {
    var createHelloWorld = function () {
        return function () {
            return "Hello World";
        };
    };
    const f = createHelloWorld();
    console.log(f());
}