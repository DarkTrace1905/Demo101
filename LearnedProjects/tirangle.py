triangle_char = input("Enter the character to use for the triangle: ")
def left_aligned_triangle(height):
    for i in range(1, height + 1):
        print(triangle_char * i)


try:
    rows = int(input("Enter the height of the triangle: "))
    if rows > 0:
        left_aligned_triangle(rows)
    else:
        print("Please enter a positive integer.")
except ValueError:
    print("Invalid input. Please enter an integer.")


##    triangle_char = input("Enter a character:\n")
triangle_height = int(input("Enter triangle height:\n"))
print()

def left_alinged_triangle(triangle_height):
    for i in range(1, triangle_height + 1):
        print(triangle_char * i)

try:
    rows = triangle_height
    if rows > 0:
        left_alinged_triangle(rows)

except ValueError:
    print("Invalid Input")
###