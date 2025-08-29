CreditCardVerifierLuhnsAlgorithm();

function CreditCardVerifierLuhnsAlgorithm() {
    var card = "4556 7375 8689 9855".replace(/ /g, "");
    console.log(Solve(card));
}
function Solve(card) {
    var nr1 = 0;
    var nr2 = 0;
    for (var i = card.length - 1; i >= 0; i--) {
        if (i % 2 === 0) {
            var x = 0;
            var temp = parseInt(card.substring(i, i + 1)) * 2;
            for (var j = 0; j < temp.toString().length; j++) {
                x += parseInt(temp.toString().substring(j, j + 1));
            }
            nr1 += x;
        }
        else {
            nr2 += parseInt(card.substring(i, i + 1));
        }
    }
    if ((nr1 + nr2) % 10 !== 0) {
        return "NO";
    }
    else {
        return "YES";
    }
}