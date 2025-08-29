OneDSpreadsheet();

function OneDSpreadsheet() {
    const N = 9;
    var ops = ["VALUE", "VALUE", "ADD", "ADD", "ADD", "ADD", "ADD", "ADD", "ADD"];
    var args1 = ["0", "1", "$0", "$1", "$2", "$3", "$4", "$5", "$6"];
    var args2 = ["_", "_", "$1", "$2", "$3", "$4", "$5", "$6", "$7"];
    Solve(N, ops, args1, args2);
}

function Solve(N, ops, args1, args2) {
    var results = new Array(N).fill(0);
    var proccesing = true;
    var temp1 = "";
    var temp2 = "";
    for (var i = 0; i < N; i++) {
        results[i] = "";
    }
    while (proccesing) {
        for (var i = 0; i < N; i++) {
            switch (ops[i]) {
                case "VALUE":
                    if (!args1[i].includes("$")) {
                        results[i] = args1[i];
                    }
                    else if (args1[i].includes("$")) {
                        temp1 = results[parseInt(args1[i].split('$')[1])];
                        if (temp1 !== "") {
                            results[i] = results[parseInt(args1[i].split('$')[1])];
                        }
                    }
                    break;
                case "ADD":
                    if (!args1[i].includes("$") && args2[i].includes("$")) {
                        temp1 = results[parseInt(args2[i].split('$')[1])];
                        if (temp1 !== "") {
                            results[i] = (parseInt(args1[i]) + parseInt(temp1)).toString();
                        }
                    }
                    else if (args1[i].includes("$") && !args2[i].includes("$")) {
                        temp1 = results[parseInt(args1[i].split('$')[1])];
                        if (temp1 !== "") {
                            results[i] = (parseInt(temp1) + parseInt(args2[i])).toString();
                        }
                    }
                    else if (!args1[i].includes("$") && !args2[i].includes("$")) {
                        results[i] = (parseInt(args1[i]) + parseInt(args2[i])).toString();
                    }
                    else if (args1[i].includes("$") && args2[i].includes("$")) {
                        temp1 = results[parseInt(args1[i].split('$')[1])];
                        temp2 = results[parseInt(args2[i].split('$')[1])];
                        if (temp1 !== "" && temp2 !== "") {
                            results[i] = (parseInt(temp1) + parseInt(temp2)).toString();
                        }
                    }
                    break;
                case "SUB":
                    if (!args1[i].includes("$") && args2[i].includes("$")) {
                        temp2 = results[parseInt(args2[i].split('$')[1])];
                        if (temp2 !== "") {
                            results[i] = (parseInt(args1[i]) - parseInt(temp2)).toString();
                        }
                    }
                    else if (args1[i].includes("$") && !args2[i].includes("$")) {
                        temp1 = results[parseInt(args1[i].split('$')[1])];
                        if (temp1 !== "") {
                            results[i] = (parseInt(temp1) - parseInt(args2[i])).toString();
                        }
                    }
                    else if (!args1[i].includes("$") && !args2[i].includes("$")) {
                        results[i] = (parseInt(args1[i]) - parseInt(args2[i])).toString();
                    }
                    else if (args1[i].includes("$") && args2[i].includes("$")) {
                        temp1 = results[parseInt(args1[i].split('$')[1])];
                        temp2 = results[parseInt(args2[i].split('$')[1])];
                        if (temp1 !== "" && temp2 !== "") {
                            results[i] = (parseInt(temp1) - parseInt(temp2)).toString();
                        }
                    }
                    break;
                case "MULT":
                    if (!args1[i].includes("$") && args2[i].includes("$")) {
                        temp2 = results[parseInt(args2[i].split('$')[1])];
                        if (temp2 !== "") {
                            results[i] = (parseInt(args1[i]) * parseInt(temp2)).toString();
                        }
                    }
                    else if (args1[i].includes("$") && !args2[i].includes("$")) {
                        temp1 = results[parseInt(args1[i].split('$')[1])];
                        if (temp1 !== "") {
                            results[i] = (parseInt(temp1) * parseInt(args2[i])).toString();
                        }
                    }
                    else if (!args1[i].includes("$") && !args2[i].includes("$")) {
                        results[i] = (parseInt(args1[i]) * parseInt(args2[i])).toString();
                    }
                    else if (args1[i].includes("$") && args2[i].includes("$")) {
                        temp1 = results[parseInt(args1[i].split('$')[1])];
                        temp2 = results[parseInt(args2[i].split('$')[1])];
                        if (temp1 !== "" && temp2 !== "") {
                            results[i] = (parseInt(temp1) * parseInt(temp2)).toString();
                        }
                    }
                    break;
                default:
                    break;
            }
        }
        var flag = 0;
        for (var i = 0; i < N; i++) {
            if (results[i] === "") {
                flag++;
            }
        }
        if (flag === 0) {
            proccesing = false;
        }
    }
    for (var i = 0; i < N; i++) {
        console.log(results[i]);
    }
}