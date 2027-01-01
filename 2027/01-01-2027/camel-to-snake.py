import re 

def to_snake(camel):
    split_case = re.split(r'([A-Z])', camel)
    snake_case = ""

    for i in range(len(split_case)):
        if len(split_case[i]) > 1:
            snake_case += split_case[i]
        else:
            snake_case += f'_{split_case[i].lower()}'

    return snake_case

print(to_snake("helloWorld")) # Should return "hello_world"
print(to_snake("myVariableName")) # Should return "my_variable_name"
print(to_snake("freecodecampDailyChallenges")) # Should return "freecodecamp_daily_challenges"