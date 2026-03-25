let count: number = 1;
function counter(increment: number): number {
  count = count + increment;
  return count;
}

document.writeln(counter(2).toString());
document.writeln(counter(2).toString());
