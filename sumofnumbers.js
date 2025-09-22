"use strict";
/**
 * Return the sum of the numbers in a list four ways:
 * for loop, while loop, recursion, and functional.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.sumFor = sumFor;
exports.sumWhile = sumWhile;
exports.sumRecursion = sumRecursion;
exports.sumTheFunctionalWay = sumTheFunctionalWay;
function sumFor(xs) {
    let total = 0;
    for (let i = 0; i < xs.length; i++) {
        total += xs[i];
    }
    return total;
}
function sumWhile(xs) {
    let total = 0;
    let i = 0;
    while (i < xs.length) {
        total += xs[i];
        i += 1;
    }
    return total;
}
function sumRecursion(xs) {
    function go(i) {
        if (i === xs.length)
            return 0;
        return xs[i] + go(i + 1);
    }
    return go(0);
}
function sumTheFunctionalWay(xs) {
    return xs.reduce((acc, n) => acc + n, 0);
}
// Demo logs for the browser console
console.log('sumFor([1,2,3,4]) =', sumFor([1, 2, 3, 4])); // 10
console.log('sumWhile([1,2,3,4]) =', sumWhile([1, 2, 3, 4])); // 10
console.log('sumRecursion([1,2,3,4]) =', sumRecursion([1, 2, 3, 4])); // 10
console.log('sumTheFunctionalWay([1,2,3,4]) =', sumTheFunctionalWay([1, 2, 3, 4])); // 10
