HappyNumbers();

function HappyNumbers() {
    var N = 24;
    Solve(N);
}
function Solve(N) {
    var Ninit = N;
    var N1 = new Array(0);
    var sumY = 0;
    var flag = 0;
    while (flag == 0) {
        if (N != 1) {
            var N2 = SumY(N, sumY);
            N = N2;
            if (!N1.includes(N2)) {
                N1.push(N2);
            }
            else {
                flag = 2;
            }
        }
        else {
            flag = 1;
        }
    }
    if (flag == 1) {
        console.log(Ninit + " :)");
    }
    else if (flag == 2) {
        console.log(Ninit + " :(");
    }
}
function SumY(N, sumY) {
    for (let i = 0; i < N.toString().length; i++) {
        var y = N.toString().substr(i, 1);
        sumY += Math.pow(y, 2);
    }
    return sumY;
}