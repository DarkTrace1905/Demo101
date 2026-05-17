miles = float(input("Enter a distance in miles: "))
hours_to_fly = miles / 500.0
hours_to_drive = miles / 60.0

print(miles, "miles would take:")
print(hours_to_fly, "hours to fly")
print(hours_to_drive, "hours to drive")
print( "That's a difference of", hours_to_drive - hours_to_fly, "hours")
print("")