NextGrowingNumber();

function NextGrowingNumber() {
    var n = 11123159995399999;
    Solve(n);
}

function Solve(n) {
   n++;
   var count = BigInt(n.toString().length);
   var cc = 0;
   var flag = true;
   for (var i = 0; i < count; i++) {
       var subs = BigInt(n.toString().substring(i, i + 1));
       if (subs >= cc && flag) {
           cc = subs;
       }
       else {
           flag = false;
           n = BigInt(n.toString().substring(0, i) + cc + n.toString().substring(i + 1));
       }
   }
   console.log(n.toString());
}