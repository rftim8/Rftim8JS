PrefixCode();

function PrefixCode() {
    const n = 14;
    var x = [
        "101",
        "0000",
        "0111",
        "01001",
        "11",
        "0110",
        "0101",
        "00111",
        "00110",
        "00101",
        "100",
        "00100",
        "00011",
        "00010"
    ];
    var y = [
        32,
        97,
        99,
        100,
        101,
        105,
        108,
        109,
        110,
        112,
        114,
        116,
        118,
        58
    ];
    var s = "0100000110000110000010101100100111101000101010101111010010110011001110110111001010111000010000000111001001110011";
    Solve(n, x, y, s);
}
function Solve(n, x, y, s) {
    var converted = new Array(n).fill("");
    var test = "";
    var testRemain = "";
    var orig = s;
    var fail = 0;
    for (var i = 0; i < y.length; i++) {
        converted[i] = String.fromCharCode(y[i]);
    }
    while (s !== "") {
        var flag = 0;
        for (var i = 0; i < x.length; i++) {
            if (s.length !== 0 && x[i].length <= s.length) {
                if (s.substring(0, x[i].length) === x[i]) {
                    s = s.substring(x[i].length, x[i].length + (s.length - x[i].length));
                    test += converted[i];
                    console.log(s);
                    console.log(x[i]);
                    console.log(converted[i]);
                    console.log(orig.length - s.length);
                    console.log();
                    flag++;
                }
            }
        }
        if (flag === 0) {
            fail = orig.length - s.length;
            testRemain = s;
            s = "";
        }
    }
    if (fail !== 0 && testRemain.length !== 0) {
        console.log("DECODE FAIL AT INDEX " + fail);
    }
    else if (fail === 0 && testRemain.length !== 0) {
        console.log("DECODE FAIL AT INDEX " + fail);
    }
    else {
        console.log(test);
    }
}