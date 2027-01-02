def convert_list_item(markdown):
    split_str = markdown.split('.')
    [num, word, result] = [split_str[0], split_str[1].strip(), "Invalid format"]

    if len(num) > 0 and num[-1].isdigit() and int(num) >= 1 and len(word) != len(split_str[1]):
        result =  f'<li>{word}</li>';

    return result

print(convert_list_item("1. My item"))  # "<li>My item</li>"
print(convert_list_item(" 1.  Another item"))  # "<li>Another item</li>"
print(convert_list_item("1 . invalid item"))  # "Invalid format"
print(convert_list_item("2. list item text"))  # "<li>list item text</li>"
print(convert_list_item(". invalid again"))  # "Invalid format"
print(convert_list_item("A. last invalid"))  # "Invalid format"
