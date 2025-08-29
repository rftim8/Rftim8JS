HorseRacingDuals();

function HorseRacingDuals() {
    const n = 3;
    var strengths = [5, 15, 17, 3, 8, 11, 28, 6, 55, 7];
    Solve(n, strengths);
}
function Solve(n, strengths) {
    strengths.sort(function (a, b) { return a - b; });
    var result = 0;
    for (var i = 0; i < strengths.length; i++) {
        if (i === 0) {
            result = strengths[n - 1];
        }
        else {
            var x = strengths[i] - strengths[i - 1];
            if (x < result) {
                result = x;
            }
        }
    }
    console.log(result);
}