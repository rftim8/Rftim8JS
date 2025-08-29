/**
 * Given a positive integer millis, write an asyncronous function that sleeps for millis milliseconds. It can resolve any value.
 * @param {number} millis
 */
_02621_Sleep();

function _02621_Sleep() {
    let t = Date.now();
    sleep(100).then(() => console.log(Date.now() - t)); // 100
}
async function sleep(millis) {
    await new Promise(o => setTimeout(o, millis));
}
async function sleep0(millis) {
    return new Promise((res, rej) => {
        try {
            setTimeout(() => res(5), millis);
        }
        catch (err) {
            rej(err);
        }
    });
}
async function sleep1(millis) {
    return new Promise(resolve => {
        setTimeout(resolve, millis);
    });
}