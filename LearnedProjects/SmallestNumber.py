# Here you can practice and get help on the exercise to find the smallest of 3 integers. Add code to do what the comments describe.

# For each of three numbers, prompt for it to be input and assign a variable to the integer value of what was input.
num1 = int(input(" Enter the first number"))
num2 = int(input(" Enter the first number"))
num3 = int(input(" Enter the first number"))
# Add conditional logic to calculate the smallest number. Your code should work even if two or all three of the numbers are equal.
if num1 <= num2 and num1 <= num3:
   smallest = num1
elif num2 <= num1 and num2 <= num3:
    smallest = num2
else:
    smallest = num3
# Print the smallest number.
print(smallest)