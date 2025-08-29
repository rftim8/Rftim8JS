StockExchangeLosses();

function StockExchangeLosses() {
    const n = 6;
    var values = [
        3, 2, 4, 2, 1, 5
    ];
    Solve(n, values);
}
function Solve(n, values) {
    var drops = new Array();
    var last = 0;
    for (var i = 0; i < n; i++) {
        if (values[i] > last) {
            last = values[i];
        }
        else if (values[i] < last) {
            drops.push(last - values[i]);
        }
    }
    for (var i = 0; i < drops.length; i++) {
        console.log("drop " + i + ": " + drops[i]);
    }
    console.log();
    var z = drops.sort(function (a, b) { return b - a; });
    console.log(drops.length === 0 ? 0 : -z[0]);
}