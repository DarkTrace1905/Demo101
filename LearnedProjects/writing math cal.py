import math
w = int(input("Enter the width: "))
x = int(input("Enter the height: "))
y = math.perm(w - x, -x)
print(f"{y:.2f}")