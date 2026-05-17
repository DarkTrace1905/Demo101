"""# Example: Checking list content and string length
users = ["Amanda", "Bob", "Charlie"]

if len(users) > 0:
    print(f"There are {len(users)} users in the system.")
else:
    print("The user list is empty.")

# Example: Password validation
password = "my_secure_pass"
if len(password) < 8:
    print("Error: Password must be at least 8 characters long.")
"""
    # A list of tasks for the day
tasks = ["Email client", "Code review", "Lunch break", "Meeting"]

# Using len() to get the count (4) and range() to create indexes (0, 1, 2, 3)
for i in range(len(tasks)):
        # i represents the current index
        print(f"Task {i + 1}: {tasks[i]}")

""" # A list of grocery items
groceries = ["Apples", "Milk", "Bread"]
index = 0

# The loop runs as long as index is 0, 1, or 2 (less than the length of 3)
while index < len(groceries):
    print(f"Buying: {groceries[index]}")
    index += 1  # Move to the next item
    """

