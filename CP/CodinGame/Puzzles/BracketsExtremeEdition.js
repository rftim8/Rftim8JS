BracketsExtremeEdition();

function BracketsExtremeEdition() {
    const expression = "{(})";
    Solve(expression);
}

function Solve(expression) {
    var lCurly = 0;
    var rCurly = 0;
    var lBracket = 0;
    var rBracket = 0;
    var lParent = 0;
    var rParent = 0;
    var result = true;
    for (var i = 0; i < expression.length; i++) {
        var symbol = expression.substring(i, i + 1);
        var symbol1 = "";
        if (i < expression.length - 1) {
            symbol1 = expression.substring(i + 1, i + 2);
        }
        switch (symbol) {
            case "{":
                lCurly++;
                if (symbol1 === "]" || symbol1 === ")") {
                    result = false;
                }
                break;
            case "}":
                rCurly++;
                break;
            case "[":
                lBracket++;
                if (symbol1 === "}" || symbol1 === ")") {
                    result = false;
                }
                break;
            case "]":
                rBracket++;
                break;
            case "(":
                lParent++;
                if (symbol1 === "]" || symbol1 === "}") {
                    result = false;
                }
                break;
            case ")":
                rParent++;
                break;
            default: break;
        }
        if (rCurly > lCurly || rBracket > lBracket || rParent > lParent) {
            result = false;
        }
    }
    if (rCurly !== lCurly || rBracket !== lBracket || rParent !== lParent) {
        result = false;
    }
    console.log(result.toString().toLowerCase());
}