EncryptionDecryptionEnigma();

function EncryptionDecryptionEnigma() {
    const operation = "ENCODE";
    //const operation = "DECODE";
    const pseudoRandomNumber = 4;
    //int pseudoRandomNumber = 7;
    //const pseudoRandomNumber = 9;
    var rotor = [
        "BDFHJLCPRTXVZNYEIWGAKMUSQO",
        "AJDKSIRUXBLHWTMCQGZNPYFVOE",
        "EKMFLGDQVZNTOWYHXUSPAIBRCJ"
    ];
    const message = "AAA";
    //string message = "WEATHERREPORTWINDYTODAY";
    //var message = "PQSACVVTOISXFXCIAMQEM";
    //string message = "XPCXAUPHYQALKJMGKRWPGYHFTKRFFFNOUTZCABUAEHQLGXREZ";
    //string message = "EVERYONEISWELCOMEHEREEVERYONEISWELCOMEHERE";
    Solve(operation, pseudoRandomNumber, message, rotor);
}
function Solve(operation, pseudoRandomNumber, message, rotor) {
    const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (operation === "ENCODE") {
        Encode(pseudoRandomNumber, rotor, message, rotor.length, alpha);
    }
    else if (operation === "DECODE") {
        Decode(pseudoRandomNumber, rotor, message, rotor.length, alpha);
    }
}
function Encode(pseudoRandomNumber, rotor, message, n, alpha) {
    var count = pseudoRandomNumber;
    var test = "";
    var test1 = new Array(n).fill("");
    for (var j = 0; j < message.length; j++) {
        var index = 0;
        var location = alpha.indexOf(message.substring(j, j + 1)) + count + j;
        if (location < alpha.length) {
            index = location;
        }
        else {
            while (location >= alpha.length) {
                location -= alpha.length;
            }
            index = location;
        }
        test += alpha.substring(index, index + 1);
    }
    for (var j = 0; j < n; j++) {
        for (var i = 0; i < test.length; i++) {
            test1[j] += rotor[j].substring(alpha.indexOf(test.substring(i, i + 1)), alpha.indexOf(test.substring(i, i + 1)) + 1);
        }
        test = test1[j];
    }
    console.log(test);
}
function Decode(pseudoRandomNumber, rotor, message, n, alpha) {
    var count = pseudoRandomNumber;
    var test = "";
    var test1 = new Array(n).fill("");
    for (var j = n - 1; j >= 0; j--) {
        for (var i = 0; i < message.length; i++) {
            test1[j] += alpha.substring(rotor[j].indexOf(message.substring(i, i + 1)), rotor[j].indexOf(message.substring(i, i + 1)) + 1);
        }
        message = test1[j];
    }
    for (var i = 0; i < message.length; i++) {
        var index = alpha.indexOf(message.substring(i, i + 1)) - count - i;
        if (index >= 0) {
            test += alpha.substring(index, index + 1);
        }
        else {
            while (index < 0) {
                index += alpha.length;
            }
            test += alpha.substring(index, index + 1);
        }
    }
    console.log(test);
}