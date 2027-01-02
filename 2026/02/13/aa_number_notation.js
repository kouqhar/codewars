function formatNumber(x) {
  const alpha = ["abcdefghijklmnopqrstuvwxyz"];

  if (x.toString().length <= 3) return x.toString();

  return x.toString().length % 3;
}

// console.log(formatNumber(0)); // "0"
// console.log(formatNumber(1)); // "1"
console.log(formatNumber(1000)); // "1k"
console.log(formatNumber(100000)); // "100k"
console.log(formatNumber(123456789)); // "123m"
console.log(formatNumber(1234567890)); // "1.23b"
console.log(formatNumber(1234567890000)); // "1.23t"
console.log(formatNumber(999999999999999)); // "999t"
console.log(formatNumber(1234567890000000000)); // "1.23ab"
