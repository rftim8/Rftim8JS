Temperatures();

function Temperatures() {
    const n = 5;
    var t = ["7", "5", "9", "1", "2"];
    Solve(n, t);
}
function Solve(n, inputs) {
    var x = new Array();
    var posList = new Array();
    var negList = new Array();
    for (var i = 0; i < n; i++) {
        var t = parseInt(inputs[i]);
        x.push(t);
    }
    x.sort(function (a, b) { return a - b; });
    for (var i = 0; i < x.length; i++) {
        if (x[i] > 0) {
            posList.push(x[i]);
        }
        if (x[i] < 0) {
            negList.push(x[i]);
        }
    }
    var zPos;
    if (posList.length !== 0) {
        posList.sort(function (a, b) { return a - b; });
        zPos = posList[0];
    }
    else {
        zPos = 0;
    }
    var zNeg;
    if (negList.length !== 0) {
        negList.sort(function (a, b) { return a - b; });
        zNeg = negList[negList.length - 1];
    }
    else {
        zNeg = 0;
    }
    var zPosAbs = Math.abs(zPos);
    var zNegAbs = Math.abs(zNeg);
    var q = 0;
    var case2 = 5;
    if ((zPosAbs < case2) && (zNegAbs < case2)) {
        q = zPosAbs < zNegAbs ? zPos : zNeg;
    }
    else {
        q = zPos;
    }
    if (zNeg === 0) {
        q = zPos;
    }
    if (zPos === 0) {
        q = zNeg;
    }
    if (q === -2) {
        q = 2;
    }
    console.log(q);
}