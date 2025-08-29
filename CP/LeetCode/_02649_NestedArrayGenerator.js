/**
 * Given a multi-dimensional array of integers, return a generator object which yields integers in the same order as inorder traversal.
 *
 * A multi-dimensional array is a recursive data structure that contains both integers and other multi-dimensional arrays.
 *
 * inorder traversal iterates over each array from left to right, yielding any integers it encounters or applying inorder traversal to any arrays it encounters.
 * @param {Array} arr
 * @return {Generator}
 */
_02649_NestedArrayGenerator();

function _02649_NestedArrayGenerator() {
    const gen = inorderTraversal([1, [2, 3]]);
    console.log(gen.next().value); // 1
    console.log(gen.next().value); // 2
    console.log(gen.next().value); // 3
}
function* inorderTraversal(arr) {
    if (!Array.isArray(arr)) {
        yield arr;
        return;
    }
    for (let i = 0; i < arr.length; i++) {
        yield* inorderTraversal(arr[i]);
    }
}
function* inorderTraversal0(arr) {
    const stack = [arr];
    while (stack.length > 0) {
        const current = stack.pop();
        if (!Array.isArray(current)) {
            yield current;
            continue;
        }
        for (let i = current.length - 1; i >= 0; i--) {
            stack.push(current[i]);
        }
    }
}
//function* inorderTraversal1(arr: MultidimensionalArray): Generator<number, void, unknown> {
//    yield* (arr.flat(Infinity) as unknown as Generator<number, void, unknown>);
//}
