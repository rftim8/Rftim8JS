SevenSegmentScanner();

function SevenSegmentScanner() {
    var line1 = " _     _  _     _  _  _  _  _ ";
    var line2 = "| |  | _| _||_||_ |_   ||_||_|";
    var line3 = "|_|  ||_  _|  | _||_|  ||_| _|";
    Solve(line1, line2, line3);
}
function Solve(line1, line2, line3) {
    var result = "";
    var n = 3;
    var nrs = line1.length / 3;
    for (var i = 0; i < nrs; i++) {
        var nr = line1.substring(0, n) + line2.substring(0, n) + line3.substring(0, n);
        switch (nr) {
            case " _ | ||_|":
                result += "0";
                break;
            case "     |  |":
                result += "1";
                break;
            case " _  _||_ ":
                result += "2";
                break;
            case " _  _| _|":
                result += "3";
                break;
            case "   |_|  |":
                result += "4";
                break;
            case " _ |_  _|":
                result += "5";
                break;
            case " _ |_ |_|":
                result += "6";
                break;
            case " _   |  |":
                result += "7";
                break;
            case " _ |_||_|":
                result += "8";
                break;
            case " _ |_| _|":
                result += "9";
                break;
            default: break;
        }
        line1 = line1.substring(n);
        line2 = line2.substring(n);
        line3 = line3.substring(n);
    }
    console.log(result);
}