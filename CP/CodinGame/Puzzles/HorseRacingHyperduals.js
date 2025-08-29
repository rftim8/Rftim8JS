HorseRacingHyperduals();

function HorseRacingHyperduals() {
    const N = 10;
    class Horse {
        id;
        v;
        e;
        constructor(id, v, e) {
            this.id = id;
            this.v = v;
            this.e = e;
        }
    }
    var horses = [
        new Horse(0, 6850207, 0),
        new Horse(1, 8707138, 0),
        new Horse(2, 8028585, 0),
        new Horse(3, 3635318, 0),
        new Horse(4, 8612162, 0),
        new Horse(5, 6854699, 0),
        new Horse(6, 7106093, 0),
        new Horse(7, 3721952, 0),
        new Horse(8, 2670046, 0),
        new Horse(9, 1746583, 0)
    ];
    //var horses = [];
    //horses.push(new Horse(i, V, E));
    Solve(N, horses);
}
function Solve(n, horses) {
    var dist = 10000000;
    for (var i = 0; i < n; i++) {
        for (var j = 0; j < n; j++) {
            if (horses[i].id !== horses[j].id) {
                var distCalc = Math.abs(horses[i].v - horses[j].v) + Math.abs(horses[i].e - horses[j].e);
                if (distCalc < dist) {
                    dist = distCalc;
                }
            }
        }
    }
    console.log(dist);
}