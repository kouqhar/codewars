function findOffender(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < (arr[i - 1] || 0)) return i - 1;
    else if (arr[i + 1] - arr[i] < 0) return i + 1;
  }
}

console.log(findOffender([1, 6, 2, 3, 4, 5])); // 1.
console.log(findOffender([1, 2, 3, 5, 4, 5])); // 3.
console.log(findOffender([2, 1])); // 0.

console.log(findOffender([2, 4, 1, 6, 8])); // 2.
console.log(findOffender([5, 18, 24, 33, 40, 55, 15, 68, 84, 91])); // 6.
