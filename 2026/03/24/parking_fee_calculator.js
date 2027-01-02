function calculateParkingFee(parkTime, pickupTime) {
  const [parkH, parkS] = parkTime.split(":");
  const [pickH, pickS] = pickupTime.split(":");
  const parkTimeH = parkH >= 12 ? 24 - parkH : parkH;

  console.log("Park hour : ", parkTimeH);

  //   console.log({
  //     pickH,
  //     pickS,
  //     parkH,
  //     parkS,
  //   });

  //   return parkTime;
}

// console.log(calculateParkingFee("09:00", "11:00")); // "$6".
// console.log(calculateParkingFee("10:00", "10:30")); // "$5".
console.log(calculateParkingFee("08:10", "10:45")); // "$9".
console.log(calculateParkingFee("14:40", "23:10")); // "$27".
// console.log(calculateParkingFee("18:15", "01:30")); // "$34".
// console.log(calculateParkingFee("11:11", "11:10")); // "$82".
