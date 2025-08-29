PowerOfThor();

function PowerOfThor() {
    Solve();
}

function Solve() {
   var inputs = readline().split(' ');
   const lightX = parseInt(inputs[0]); // the X position of the light of power
   const lightY = parseInt(inputs[1]); // the Y position of the light of power
   const initialTx = parseInt(inputs[2]); // Thor's starting X position
   const initialTy = parseInt(inputs[3]); // Thor's starting Y position
   // game loop
   while (true) {
       const remainingTurns = parseInt(readline()); // The remaining amount of turns Thor can move. Do not remove this line.
       var dirX = "";
       var dirY = "";
       if (lightX > initialTx) {
           dirX = "E";
           initialTx--;
       }
       else if (lightX < initialTx) {
           dirX = "W";
           initialTx++;
       }
       if (lightY < initialTy) {
           dirY = "N";
           initialTy--;
       }
       else if (lightY > initialTy) {
           dirY = "S";
           initialTy++;
       }
       console.log(dirY + dirX);
   }
}