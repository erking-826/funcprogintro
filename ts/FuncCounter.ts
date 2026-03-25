type counter = {
  count: number;
  increment: number;
};
/*
function counterIncrement(current: counter) {
  return current.count + current.increment;
}
 */

// same function as above but using the arrow notation
let counterIncrement = (current: counter): number => {
  return current.count + current.increment;
}

const newcounter: counter = {count: 1, increment: 2};
document.writeln(counterIncrement(newcounter).toString());
newcounter.count = counterIncrement(newcounter);
document.writeln(counterIncrement(newcounter).toString());
newcounter.count = counterIncrement(newcounter);
document.writeln(counterIncrement(newcounter).toString());
