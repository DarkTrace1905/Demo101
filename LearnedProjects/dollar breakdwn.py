# Read the total amount from input
total_dollars = int(input("Enter total dollars: "))

# 1. Find maximum number of 10-dollar bills
num_tens = total_dollars // 10
remainder = total_dollars % 10

# 2. Find maximum number of 5-dollar bills from the remainder
num_fives = remainder // 5
remainder = remainder % 5

# 3. The final remainder is the number of 1-dollar bills
num_ones = remainder

# Output the results
print(f"10-dollar bills: {num_tens}")
print(f"5-dollar bills: {num_fives}")
print(f"1-dollar bills: {num_ones}")