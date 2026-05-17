# Program to calculate weekly paycheck with overtime

# 1. Input: Get the number of hours worked
# We use float() because hours can be decimals (e.g., 35.5 hours)
hours_worked = float(input("Enter total hours worked this week: "))

# 2. Process: Calculate pay based on hours
if hours_worked <= 40:
    # Scenario A: No overtime
    total_pay = hours_worked * 20
else:
    # Scenario B: Overtime logic
    # First 40 hours are at $20
    base_pay = 40 * 20

    # Remaining hours are at $30
    overtime_hours = hours_worked - 40
    overtime_pay = overtime_hours * 30

    # Combine them
    total_pay = base_pay + overtime_pay

# 3. Output: Print the result
print(f"Total weekly paycheck: ${total_pay}")