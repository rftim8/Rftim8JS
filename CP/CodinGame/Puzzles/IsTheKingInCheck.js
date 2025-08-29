IsTheKingInCheck();

function IsTheKingInCheck() {
    const N = 8;
    var chessRow = [
        "__R_____",
        "________",
        "________",
        "________",
        "________",
        "__K_____",
        "________",
        "________"
    ];
    //chessRow.replace(/ /g, "")
    Solve(chessRow, N);
}
function Solve(chessRow, N) {
    var check = false;
    var kingX = 0;
    var kingY = 0;
    for (var i = 0; i < N; i++) {
        for (var j = 0; j < N; j++) {
            if (chessRow[i].substring(j, j + 1) === "K") {
                kingX = i;
                kingY = j;
            }
        }
    }
    for (var i = 0; i < N; i++) {
        for (var j = 0; j < N; j++) {
            if (chessRow[i].substring(j, j + 1) === "B") {
                if (Math.abs(kingX - i) === Math.abs(kingY - j)) {
                    check = true;
                }
            }
            if (chessRow[i].substring(j, j + 1) === "R") {
                if (kingX === i || kingY === j) {
                    check = true;
                }
            }
            if (chessRow[i].substring(j, j + 1) === "Q") {
                if ((kingX === i || kingY === j) || Math.abs(kingX - i) === Math.abs(kingY - j)) {
                    check = true;
                }
            }
            if (chessRow[i].substring(j, j + 1) === "N") {
                if ((kingX === i - 1 && kingY === j + 2) ||
                    (kingX === i - 2 && kingY === j + 1) ||
                    (kingX === i - 2 && kingY === j - 1) ||
                    (kingX === i - 1 && kingY === j - 2) ||
                    (kingX === i + 1 && kingY === j - 2) ||
                    (kingX === i + 2 && kingY === j - 1) ||
                    (kingX === i + 2 && kingY === j + 1) ||
                    (kingX === i + 1 && kingY === j + 2)) {
                    check = true;
                }
            }
        }
    }
    if (check) {
        console.log("Check");
    }
    else {
        console.log("No Check");
    }
}