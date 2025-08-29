ThereIsNoSpoon();

function ThereIsNoSpoon() {
    var width = 4;
    var height = 3;
    var lines = [];
    //Solve(width, height, lines);
}
function Solve(width, height, lines) {
    class Node {
        x;
        y;
        nextY;
        nextX;
        prevX;
        prevY;
        constructor(x, y, nextX, nextY, prevX, prevY) {
            this.x = x;
            this.y = y;
            this.nextX = nextX;
            this.nextY = nextY;
            this.prevX = prevX;
            this.prevY = prevY;
        }
    }
    var nodes = new Array();
    for (var i = 0; i < height; i++) {
        for (var j = 0; j < width; j++) {
            var nextX = -1;
            var nextY = -1;
            var prevX = -1;
            var prevY = -1;
            if (lines[i].substring(j, j + 1) === "0") {
                var x = j;
                var y = i;
                var a = 1;
                var b = 1;
                var right = false;
                var down = false;
                while (j + a < width) {
                    if (!right) {
                        if (lines[i].substring(j + a, j + a + 1) === "0") {
                            nextX = j + a;
                            nextY = i;
                            right = true;
                        }
                        else {
                            nextX = -1;
                            nextY = -1;
                        }
                    }
                    a++;
                }
                while (i + b < height) {
                    if (!down) {
                        if (lines[i + b].substring(j, j + 1) === "0") {
                            prevX = j;
                            prevY = i + b;
                            down = true;
                        }
                        else {
                            prevX = -1;
                            prevY = -1;
                        }
                    }
                    b++;
                }
                nodes.push(new Node(x, y, nextX, nextY, prevX, prevY));
            }
        }
    }
    for (var i = 0; i < nodes.length; i++) {
        console.log(nodes[i].x + " " + nodes[i].y + " " + nodes[i].nextX + " " + nodes[i].nextY + " " + nodes[i].prevX + " " + nodes[i].prevY);
    }
}