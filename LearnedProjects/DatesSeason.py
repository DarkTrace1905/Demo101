input_month = input()
input_day = int(input())

months = ["January", "February", "March", "April", "May", "June",
          "July", "August", "September", "October", "November", "December"]

# 1. Validation: Check if month exists and day is generally valid (1-31)
if input_month not in months or not (1 <= input_day <= 31):
    print("Invalid")

# 2. Logic: Check seasons in order
elif (input_month == "March" and input_day >= 20) or input_month in ["April", "May"] or (input_month == "June" and input_day <= 20):
    print("Spring")

elif (input_month == "June" and input_day >= 21) or input_month in ["July", "August"] or (input_month == "September" and input_day <= 21):
    print("Summer")

elif (input_month == "September" and input_day >= 22) or input_month in ["October", "November"] or (input_month == "December" and input_day <= 20):
    print("Autumn")

else:
    print("Winter")