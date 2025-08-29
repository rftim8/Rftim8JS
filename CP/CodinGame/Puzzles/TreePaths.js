TreePaths();

function TreePaths() {
    var V = 2;
    var M = 1;
    var P = [];
    var L = [];
    var R = [];
    P.push(3);
    L.push(2);
    R.push(1);
    Solve(V, M, P, L, R);
}
function Solve(V, M, P, L, R) {
    var result = "";
    for (var i = M - 1; i >= 0; i--) {
        if (P[i] === V) {
            result = "Root " + result;
        }
        if (L[i] === V) {
            V = P[i];
            result = "Left " + result;
        }
        if (R[i] === V) {
            V = P[i];
            result = "Right " + result;
        }
    }
    console.log(result.trim());
}