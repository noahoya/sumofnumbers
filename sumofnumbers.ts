/**
 * Return the sum of the numbers in a list four ways:
 * for loop, while loop, recursion, and functional.
 */

export function sumFor(xs: number[]): number {
  let total = 0;
  for (let i = 0; i < xs.length; i++) {
    total += xs[i];
  }
  return total;
}

export function sumWhile(xs: number[]): number {
  let total = 0;
  let i = 0;
  while (i < xs.length) {
    total += xs[i];
    i += 1;
  }
  return total;
}

export function sumRecursion(xs: number[]): number {
  function go(i: number): number {
    if (i === xs.length) return 0;
    return xs[i] + go(i + 1);
  }
  return go(0);
}

export function sumTheFunctionalWay(xs: number[]): number {
  return xs.reduce((acc, n) => acc + n, 0);
}

// Demo logs for the browser console
console.log('sumFor([1,2,3,4]) =', sumFor([1, 2, 3, 4])); // 10
console.log('sumWhile([1,2,3,4]) =', sumWhile([1, 2, 3, 4])); // 10
console.log('sumRecursion([1,2,3,4]) =', sumRecursion([1, 2, 3, 4])); // 10
console.log('sumTheFunctionalWay([1,2,3,4]) =', sumTheFunctionalWay([1, 2, 3, 4])); // 10
