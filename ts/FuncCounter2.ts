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
let counterIncrement = (current: counter): counter => {
  return <const>{
    count: current.count + current.increment,
    increment: current.increment
  };
}

let newcounter: counter = {count: 1, increment: 2};
document.writeln(counterIncrement(newcounter).count.toString());
newcounter = counterIncrement(newcounter);
document.writeln(counterIncrement(newcounter).count.toString());
newcounter = counterIncrement(newcounter);
document.writeln(counterIncrement(newcounter).count.toString());


