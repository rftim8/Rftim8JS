SudokuValidator();

function SudokuValidator() {
    const N = 9;
    var sudoku = [
        [1, 2, 3, 4, 5, 6, 7, 8, 9],
        [4, 1, 6, 7, 8, 9, 1, 2, 3],
        [7, 8, 9, 1, 2, 3, 4, 5, 6],
        [9, 1, 2, 3, 4, 5, 6, 7, 8],
        [3, 4, 5, 6, 7, 8, 9, 1, 2],
        [6, 7, 8, 9, 1, 2, 3, 4, 5],
        [8, 9, 1, 2, 3, 4, 5, 6, 7],
        [2, 3, 4, 5, 6, 7, 8, 9, 1],
        [5, 6, 7, 8, 9, 1, 2, 3, 4]
    ];
    Solve(N, sudoku);
}
function Solve(N, sudoku) {
    var result = true;
    var rowColError = true;
    var boxError = true;
    var nr = 1;
    while (nr < 10) {
        for (var i = 0; i < N; i++) {
            for (var j = 0; j < N; j++) {
                if (sudoku[i][j] === nr) {
                    for (var k = 0; k < N; k++) {
                        for (var l = 0; l < N; l++) {
                            if ((sudoku[k][j] === nr || sudoku[i][l] === nr) && (i !== k && j !== l)) {
                                rowColError = false;
                            }
                        }
                    }
                }
            }
        }
        var count = 0;
        var boxSize = 3;
        var start = 0;
        while (boxSize < 10) {
            if (count < 2) {
                count = 0;
                for (var i = start; i < boxSize; i++) {
                    for (var j = start; j < boxSize; j++) {
                        if (sudoku[i][j] === nr) {
                            count++;
                        }
                    }
                }
                boxSize += 3;
                start += 3;
            }
            else {
                boxSize = 10;
                boxError = false;
            }
        }
        nr++;
    }
    if (!rowColError || !boxError) {
        result = false;
        console.log(result.toString().toLowerCase());
    }
    else {
        console.log(result.toString().toLowerCase());
    }
}