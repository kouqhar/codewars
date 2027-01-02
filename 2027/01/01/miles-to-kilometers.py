def convert_to_km(miles):

    return round(miles * 1.60934, 2)

print(convert_to_km(1)) # Should return 1.61
print(convert_to_km(21)) # Should return 33.8
print(convert_to_km(3.5)) # Should return 5.63
print(convert_to_km(0)) # Should return 0
print(convert_to_km(0.621371)) # Should return 1
