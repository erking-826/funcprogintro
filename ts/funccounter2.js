/*
function counterIncrement(current: counter) {
  return current.count + current.increment;
}
 */
// same function as above but using the arrow notation
var counterIncrement = function (current) {
    return {
        count: current.count + current.increment,
        increment: current.increment
    };
};
var newcounter = { count: 1, increment: 2 };
document.writeln(counterIncrement(newcounter).count.toString());
newcounter = counterIncrement(newcounter);
document.writeln(counterIncrement(newcounter).count.toString());
newcounter = counterIncrement(newcounter);
document.writeln(counterIncrement(newcounter).count.toString());
