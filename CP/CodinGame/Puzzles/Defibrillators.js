Defibrillators();

function Defibrillators() {
    var LON = "3,879483";
    var LAT = "43,608177";
    const N = 3;
    var locations = [
        "1; Maison de la Prevention Sante; 6 rue Maguelone 340000 Montpellier; ; 3,87952263361082; 43,6071285339217",
        "2; Hotel de Ville; 1 place Georges Freche 34267 Montpellier; ; 3,89652239197876; 43,5987299452849",
        "3; Zoo de Lunaret; 50 avenue Agropolis 34090 Mtp; ; 3,87388031141133; 43,6395872778854"
    ];
    Solve(LON, LAT, N, locations);
}
function Solve(LON, LAT, N, locations) {
    var temp = 0.0;
    var location = new Array(N).fill(0);
    var index = 0;
    var exact = 0;
    for (var i = 0; i < N; i++) {
        var DEFIB = locations[i];
        location[i] = DEFIB;
        var LON2 = parseFloat(DEFIB.split(';')[4].replace(/,/g, "."));
        var LAT2 = parseFloat(DEFIB.split(';')[5].replace(/,/g, "."));
        var LON1 = parseFloat(LON.replace(/,/g, "."));
        var LAT1 = parseFloat(LAT.replace(/,/g, "."));
        if (LON1 !== LON2 && LAT1 !== LAT2) {
            var x = (LON1 - LON2) * Math.cos((LAT2 + LAT1) / 2);
            var y = LAT1 - LAT2;
            var d = Math.sqrt(Math.pow(x, 2) + Math.pow(y, 2)) * 6371;
            if (d < temp) {
                temp = d;
                index = i;
            }
            if (temp === 0) {
                temp = d;
                index = i;
            }
        }
        else {
            exact = i;
        }
    }
    if (exact === 0) {
        console.log(location[index].split(';')[1]);
    }
    else {
        console.log(location[exact].split(';')[1]);
    }
}