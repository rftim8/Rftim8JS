RectanglePartition();

function RectanglePartition() {
    var w = 10;
    var h = 5;
    var x = [0, 2, 5, 10];
    var y = [0, 3, 5];
    Solve(x, y);
}
function Solve(x, y) {
    var result = 0;
    if (x.length >= y.length) {
        for (var k = 0; k < x.length; k++) {
            for (var l = 0; l < k; l++) {
                for (var m = 0; m < y.length; m++) {
                    for (var n = 0; n < m; n++) {
                        if (x[k] - x[l] === y[m] - y[n]) {
                            result++;
                        }
                    }
                }
            }
        }
    }
    else {
        for (var k = 0; k < y.length; k++) {
            for (var l = 0; l < k; l++) {
                for (var m = 0; m < x.length; m++) {
                    for (var n = 0; n < m; n++) {
                        if (y[k] - y[l] === x[m] - x[n]) {
                            result++;
                        }
                    }
                }
            }
        }
    }
    console.log(result);
}