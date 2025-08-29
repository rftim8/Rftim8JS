ASCIIArt();

function ASCIIArt() {
    var T = "E";
    var ROW = " #  ##   ## ##  ### ###  ## # # ###  ##";
    T = T.toUpperCase();
    Solve(T, ROW);
}

function Solve(t, row) {
    const alphaUpper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    var indexes = new Array(t.length).fill(0);
    for (var i = 0; i < t.length; i++) {
        if (!alphaUpper.includes(t.substring(i, i + 1).toUpperCase())) {
            indexes[i] = 26;
        }
        else {
            indexes[i] = alphaUpper.indexOf(t.substring(i, i + 1).toUpperCase());
        }
    }
    var result = "";
    if (row.length < 150) {
        for (var i = 0; i < indexes.length; i++) {
            result += row.substring(indexes[i] * 4, (indexes[i] * 4) + 4);
        }
    }
    else {
        for (var i = 0; i < indexes.length; i++) {
            result += row.substring(indexes[i] * 20, (indexes[i] * 20) + 20);
        }
    }
    console.log(result);
}
