RugbyScore();

function RugbyScore() {
    var n = 12;
    Solve(n);
}
function Solve(n) {
    const touchdown = 5;
    const kick = 2;
    const drop = 3;
    var tdCount = n / touchdown;
    var kickCount = tdCount;
    var dropCount = n / drop;
    var score = 0;
    for (var i = 0; i <= tdCount; i++) {
        for (var j = 0; j <= kickCount; j++) {
            for (var k = 0; k <= dropCount; k++) {
                var tdValue = i * touchdown;
                var kickValue = j * kick;
                var dropValue = k * drop;
                if (j <= i) {
                    score = tdValue + kickValue + dropValue;
                    if (score === n) {
                        console.log(i + " " + j + " " + k);
                    }
                }
            }
        }
    }
}