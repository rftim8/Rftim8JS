WaysToMakeChange();

function WaysToMakeChange() {
    var N = 10;
    var S = 2;
    var vi = [1, 5];
    Solve(N, S, vi);
}
function Solve(N, S, vi) {
    var combo = new Array(N + 1).fill(0);
    combo[0] = 1;
    for (var i = 0; i < S; i++) {
        for (var j = 0; j < combo.length; j++) {
            if (vi[i] <= j) {
                combo[j] += combo[j - vi[i]];
            }
        }
    }
    console.log(combo[N]);
}