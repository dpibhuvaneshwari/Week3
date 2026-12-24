function fibonacci(n: number): number {
  let a = 0;
  let b = 1;
  for (let i = 0; i < n; i++) {
    let c = a + b;
    a = b;
    b = c;
  }
  return a;
}
console.log(fibonacci(21));
console.log(fibonacci(7));
console.log(fibonacci(5));
console.log(fibonacci(6));
console.log(fibonacci(15));
console.log(fibonacci(50));