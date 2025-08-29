TheDescent();

function TheDescent() {
    var mountainH = [9, 8, 7, 4, 5, 6, 2, 1];
    Solve(mountainH);
}
function Solve(mountainH) {
    var max = 0;
    var index = 0;
    for (let i = 0; i < 8; i++) {
        if (mountainH[i] > max) {
            max = mountainH[i];
            index = i;
        }
    }
    console.log(index);
}