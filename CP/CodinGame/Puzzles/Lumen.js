Lumen();

function Lumen() {
    const N = 5;
    const L = 3;
    var cell = [
        ["X", "X", "X", "X", "X"],
        ["X", "C", "X", "X", "X"],
        ["X", "X", "X", "X", "X"],
        ["X", "X", "X", "X", "X"],
        ["X", "X", "X", "X", "X"]
    ];
    //for (var i = 0; i < N; i++) {
    //    cell[i] = new Array(N);
    //}
    Solve(N, L, cell);
}
function Solve(N, L, cell) {
    var cCount = 0;
    for (var i = 0; i < N; i++) {
        for (var j = 0; j < N; j++) {
            if (cell[i][j] === "C") {
                cCount++;
            }
        }
    }
    var cX = new Array(cCount).fill(0);
    var cY = new Array(cCount).fill(0);
    var ccount = 0;
    for (var i = 0; i < N; i++) {
        for (var j = 0; j < N; j++) {
            if (cell[i][j] === "C") {
                cX[ccount] = i;
                cY[ccount] = j;
                ccount++;
            }
        }
    }
    for (var i = 0; i < N; i++) {
        for (var j = 0; j < N; j++) {
            for (var k = 0; k < cCount; k++) {
                if ((Math.abs(i - cX[k]) < L && Math.abs(j - cY[k]) < L) && cell[i][j] !== "C") {
                    cell[i][j] = "A";
                }
                else {
                    if (cell[i][j] !== "C" && cell[i][j] !== "A") {
                        cell[i][j] = "0";
                    }
                }
            }
        }
    }
    var dark = 0;
    for (var i = 0; i < N; i++) {
        var z = "";
        for (var j = 0; j < N; j++) {
            if (cell[i][j] === "0") {
                dark++;
            }
            z += cell[i][j].toString();
        }
        console.log(z);
    }
    if (cCount === 0) {
        console.log(N * N);
    }
    else {
        console.log(dark);
    }
}