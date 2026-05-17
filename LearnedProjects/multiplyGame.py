num_in_tens = int(input("Enter the tens digit: "))
num_in_ones = int(input("Enter the ones digit: "))

num_in = num_in_tens * 10 + num_in_ones

print("You entered", num_in)
print(num_in, "* 11 is", num_in * 11)

# The hundreds digit handles the carry: if the sum is 13, it adds 1 to the tens
num_out_hundreds = num_in_tens + ((num_in_tens + num_in_ones) // 10)

# The new tens digit is the remainder of the sum (e.g., if sum is 13, this is 3)
num_out_tens = (num_in_tens + num_in_ones) % 10

# The ones digit remains the same as the original input's ones digit
num_out_ones = num_in_ones

print("An easy mental way to find the answer is:")
print(num_in_tens, ",", num_in_tens, "+", num_in_ones, ",", num_in_ones)

# Combine the digits into the final number using place values
num_out = (num_out_hundreds * 100) + (num_out_tens * 10) + num_out_ones

print(num_out)