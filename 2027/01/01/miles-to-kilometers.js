function convertToKm(miles) {
  return Math.round(miles * 1.60934 * 100) / 100;
}

console.log(convertToKm(1)); // Should return 1.61
console.log(convertToKm(21)); // Should return 33.8
console.log(convertToKm(3.5)); // Should return 5.63
console.log(convertToKm(0)); // Should return 0
console.log(convertToKm(0.621371)); // Should return 1
