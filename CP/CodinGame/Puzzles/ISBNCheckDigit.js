ISBNCheckDigit();

function ISBNCheckDigit() {
    const n = 8;
    const alpha = "abcdefghijklmnopqrstuvwxyz";
    var ISBN = [
        "0306406152",
        "013603599X",
        "1145185215X",
        "9780306406157",
        "9780306406154",
        "978043551907X",
        "0387372350",
        "9780133661750"
    ];
    Solve(n, alpha, ISBN);
}
function Solve(n, alpha, ISBN) {
    var invalid = new Array();
    var counter = 0;
    for (var i = 0; i < n; i++) {
        var isbn = ISBN[i];
        var checkISBNlength = isbn.length === 10 || isbn.length === 13;
        if (checkISBNlength) {
            var checkISBNAlpha = false;
            for (var j = 0; j < isbn.length - 1; j++) {
                if (alpha.includes(isbn.substring(j, j + 1)) || alpha.toUpperCase().includes(isbn.substring(j, j + 1))) {
                    checkISBNAlpha = true;
                    j = isbn.length - 1;
                }
            }
            if (checkISBNAlpha) {
                invalid.push(isbn);
                counter++;
            }
            else {
                if (isbn.length === 10) {
                    var result = 0;
                    var weight = 10;
                    for (var k = 0; k < isbn.length - 1; k++) {
                        result += parseInt(isbn.substring(k, k + 1)) * weight;
                        weight--;
                    }
                    if (isbn.substring(isbn.length - 1, isbn.length) !== "X") {
                        if (result % 11 !== 0) {
                            if (11 - (result % 11) !== parseInt(isbn.substring(isbn.length - 1, isbn.length))) {
                                invalid.push(isbn);
                                counter++;
                            }
                        }
                        else {
                            if (parseInt(isbn.substring(isbn.length - 1, isbn.length)) !== 0) {
                                invalid.push(isbn);
                                counter++;
                            }
                        }
                    }
                    else {
                        if (11 - (result % 11) !== 10) {
                            invalid.push(isbn);
                            counter++;
                        }
                    }
                }
                else if (isbn.length === 13) {
                    var result = 0;
                    var weight = 12;
                    for (var k = 0; k < isbn.length - 1; k++) {
                        if (weight % 2 === 0) {
                            result += parseInt(isbn.substring(k, k + 1)) * 1;
                            weight--;
                        }
                        else {
                            result += parseInt(isbn.substring(k, k + 1)) * 3;
                            weight--;
                        }
                    }
                    if (isbn.substring(isbn.length - 1, isbn.length) !== "X") {
                        if (result % 10 !== 0) {
                            if (10 - (result % 10) !== parseInt(isbn.substring(isbn.length - 1, isbn.length))) {
                                invalid.push(isbn);
                                counter++;
                            }
                        }
                        else {
                            if (parseInt(isbn.substring(isbn.length - 1, isbn.length)) !== 0) {
                                invalid.push(isbn);
                                counter++;
                            }
                        }
                    }
                    else {
                        invalid.push(isbn);
                        counter++;
                    }
                }
            }
        }
        else {
            invalid.push(isbn);
            counter++;
        }
    }
    console.log(counter + " invalid:");
    for (var i = 0; i < invalid.length; i++) {
        console.log(invalid[i]);
    }
}