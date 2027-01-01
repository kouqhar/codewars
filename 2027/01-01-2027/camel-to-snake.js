function toSnake(camel) {
  const split_case = camel.split(/([A-Z])/g);
  let snake_case = "";

  for (let i = 0; i < split_case.length; i++) {
    const curr = split_case[i];
    if (curr.length > 1) snake_case += curr;
    else snake_case += `_${curr.toLowerCase()}`;
  }

  return snake_case;
}

console.log(toSnake("helloWorld")); // Should return "hello_world"
console.log(toSnake("myVariableName")); // Should return "my_variable_name"
console.log(toSnake("freecodecampDailyChallenges")); // Should return "freecodecamp_daily_challenges"
