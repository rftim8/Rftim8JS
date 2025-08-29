/**
 * Write a generator function that returns a generator object which yields the fibonacci sequence.
 *
 * The fibonacci sequence is defined by the relation Xn = Xn-1 + Xn-2.
 *
 * The first few numbers of the series are 0, 1, 1, 2, 3, 5, 8, 13.
 * @return {Generator<number>}
 */
_02648_GenerateFibonacciSequence();

function _02648_GenerateFibonacciSequence() {
    const gen = fibGenerator();
    console.log(gen.next().value); // 0
    console.log(gen.next().value); // 1
}
function* fibGenerator() {
    let prev1 = 0;
    let prev2 = 1;
    while (true) {
        yield prev1;
        const temp = prev1;
        prev1 = prev2;
        prev2 += temp;
    }
}

function* fibGenerator0() {
    let a = 0;
    let b = 1;
    while (true) {
        yield a;
        [a, b] = [b, a + b];
    }
}
