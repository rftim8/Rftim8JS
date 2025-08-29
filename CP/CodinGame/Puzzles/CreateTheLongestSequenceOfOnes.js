CreateTheLongestSequenceOfOnes();

function CreateTheLongestSequenceOfOnes() {
    //const b = "00";
    //const b = "01010";
    //const b = "11011101111";
    //const b = "01110100110011000101001100011110010010101011111011";
    //const b = "0010000011000101001110010011011001000111010010101111000011011110001000000000100010100011010100011101";
    const b = "1011010111110110111001001110111011000001011010110011101101111101111111011100011001101011011110001010";
    Solve(b);
}

function Solve(b) {
    var result = 0;
    for (var i = 0; i < b.length; i++) {
        if (b.substring(i, i + 1) === "0") {
            b = b.substring(0, i) + "1" + b.substring(i + 1);
            var array = b.split('0');
            var maxLength = 0;
            var longestString = 0;
            for (var j = 0; j < array.length; j++) {
                if (array[j].length > maxLength) {
                    maxLength = array[j].length;
                    longestString = array[j];
                }
            }
            var count = longestString.toString.length;
            if (result < count) {
                result = count;
            }
            b = b.substring(0, i) + "0" + b.substring(i + 1);
        }
    }
    console.log(result);
}