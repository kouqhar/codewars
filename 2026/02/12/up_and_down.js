function arrange(strng) {
  strng = strng.split(" ").sort((a, b) => a.length - b.length);

  const newArr = [];
  let index = 1;

  while (strng.length > 0) {
    const firstElem = strng[0];
    const nextElem = strng[index];
    const afterNextElem = strng[index + 1];

    if (firstElem.length === nextElem.length) {
      if (nextElem.length === afterNextElem.length) {
        newArr.push(nextElem.toUpperCase());
        strng.splice(index, 1);
      } else {
        newArr.push(firstElem.toUpperCase());
        strng.splice(0, 1);
      }
    } else {
      newArr.push(firstElem.toUpperCase());
      strng.splice(0, 1);
    }
  }

  strng.forEach((elem) => {
    const [nextToLast, last, newArrLength, elemLength] = [
      newArr.at(-2).length,
      newArr.at(-1).length,
      newArr.length,
      elem.length,
    ];
  });

  return newArr;
}

console.log(arrange("who hit retaining The That a we taken")); // who RETAINING hit THAT a THE we TAKEN

console.log(arrange("on the way to the cinema"));
