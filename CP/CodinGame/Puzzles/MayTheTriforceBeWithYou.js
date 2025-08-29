MayTheTriforceBeWithYou();

function MayTheTriforceBeWithYou() {
    var N = 5;
    Solve(N);
}
function Solve(N) {
    var h = N * 2;
    var markPos = h - 1;
    var upperCount = 1;
    var lowerCount = 1;
    for (var i = 0; i < h; i++) {
        var ms = "";
        for (var j = 0; j < (h * 2) - 1; j++) {
            if (i < N) {
                if (i === 0 && j === 0) {
                    ms += ".";
                }
                else if (j > markPos - upperCount && j < markPos + upperCount) {
                    ms += "*";
                }
                else if (j < markPos + upperCount) {
                    ms += " ";
                }
            }
            else {
                if ((j > N - 1 - lowerCount && j < N - 1 + lowerCount) || (j > N - 1 + h - lowerCount && j < N - 1 + h + lowerCount)) {
                    ms += "*";
                }
                else if (j < N || j < N + h) {
                    ms += " ";
                }
            }
        }
        console.log(ms);
        if (i < N) {
            upperCount++;
        }
        else {
            lowerCount++;
        }
    }
}