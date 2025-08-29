GhostLegs();

function GhostLegs() {
    const W = 13;
    const H = 8;
    var line = [
        "A  B  C  D  E",
        "|  |  |  |  |",
        "|  |--|  |  |",
        "|--|  |  |  |",
        "|  |  |--|  |",
        "|  |--|  |--|",
        "|  |  |  |  |",
        "1  2  3  4  5"
    ];
    Solve(W, H, line);
}
function Solve(W, H, line) {
    for (var i = 0; i < W; i++) {
        var player = line[0].substring(i, i + 1);
        if (player !== " ") {
            var posCol = line[0].indexOf(player);
            for (var j = 1; j < H - 1; j++) {
                var executed = false;
                for (var k = 0; k < W; k++) {
                    if (k === posCol) {
                        if (!executed) {
                            var left = "";
                            var right = "";
                            if (posCol === 0) {
                                left = line[j].substring(k, k + 1);
                                right = line[j].substring(k + 1, k + 2);
                            }
                            else if (posCol === W - 1) {
                                left = line[j].substring(k - 1, k);
                                right = line[j].substring(k, k + 1);
                            }
                            else {
                                left = line[j].substring(k - 1, k);
                                right = line[j].substring(k + 1, k + 2);
                            }
                            if (left === "-") {
                                posCol -= 3;
                                executed = true;
                            }
                            else if (right === "-") {
                                posCol += 3;
                                executed = true;
                            }
                        }
                    }
                }
            }
            console.log(player + line[H - 1].substring(posCol, posCol + 1));
        }
    }
}