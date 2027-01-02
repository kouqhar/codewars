function convertListItem(markdown) {
  const split_str = markdown.split(".");
  let [num, word, result] = [
    split_str[0],
    split_str[1].trim(),
    "Invalid format",
  ];

  if (
    Number(num.at(-1)) >= 1 &&
    Number(num) >= 1 &&
    word.length != split_str[1].length
  )
    result = `<li>${word}</li>`;

  return result;
}

console.log(convertListItem("1. My item")); // "<li>My item</li>".
console.log(convertListItem(" 1.  Another item")); // "<li>Another item</li>".
console.log(convertListItem("1 . invalid item")); // "Invalid format".
console.log(convertListItem("2. list item text")); // "<li>list item text</li>".
console.log(convertListItem(". invalid again")); // "Invalid format".
console.log(convertListItem("A. last invalid")); // "Invalid format".
