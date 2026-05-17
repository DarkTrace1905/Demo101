minutes = int(input("Enter minutes: "))
hours = minutes // 60
minutes_remaining = minutes % 60

print(minutes, "minute(s) is", hours, "hour(s) and", minutes_remaining, "minute(s).")