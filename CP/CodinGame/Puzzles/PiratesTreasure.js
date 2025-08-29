PiratesTreasure();

function PiratesTreasure() {
    var w = 4;
    var h = 4;
    var x = [
        [1, 1, 1, 0],
        [1, 0, 1, 0],
        [1, 1, 1, 1],
        [0, 0, 1, 1]
    ];
    Solve(w, h, x);
}

function Solve(w, h, x) {
    for (var i = 0; i < h; i++) {
        for (var j = 0; j < w; j++) {
            if (x[i][j] === 0) {
                var N = i - 1 >= 0 && x[i - 1][j] === 1;
                var Nwall = i - 1 < 0;
                var NE = i - 1 >= 0 && j + 1 < w && x[i - 1][j + 1] === 1;
                var NEwall = i - 1 < 0 || j + 1 >= w;
                var E = j + 1 < w && x[i][j + 1] === 1;
                var Ewall = j + 1 >= w;
                var SE = i + 1 < h && j + 1 < w && x[i + 1][j + 1] === 1;
                var SEwall = i + 1 >= h || j + 1 >= w;
                var S = i + 1 < h && x[i + 1][j] === 1;
                var Swall = i + 1 >= h;
                var SW = i + 1 < h && j - 1 >= 0 && x[i + 1][j - 1] === 1;
                var SWwall = i + 1 >= h || j - 1 < 0;
                var W = j - 1 >= 0 && x[i][j - 1] === 1;
                var Wwall = j - 1 < 0;
                var NW = i - 1 >= 0 && j - 1 >= 0 && x[i - 1][j - 1] === 1;
                var NWwall = i - 1 < 0 || j - 1 < 0;
                if ((N || Nwall) &&
                    (NE || NEwall) &&
                    (E || Ewall) &&
                    (SE || SEwall) &&
                    (S || Swall) &&
                    (SW || SWwall) &&
                    (W || Wwall) &&
                    (NW || NWwall)) {
                    console.log(j.toString() + " " + i.toString());
                }
            }
        }
    }
}