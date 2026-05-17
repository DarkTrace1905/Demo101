"""# Program to calculate statistics from student test scores.
midterm_scores = [99.5, 78.25, 76, 58.5, 100, 87.5, 91, 68, 100]
final_scores = [55, 62, 100, 98.75, 80, 76.5, 85.25]

# Combine the scores into a single list
all_scores = midterm_scores + final_scores

num_midterm_scores = len(midterm_scores)
num_final_scores = len(final_scores)

print(f"{num_midterm_scores} students took the midterm.")
print(f"{num_final_scores} students took the final.")

# Calculate the number of students who took the midterm but not the final
dropped_students = num_midterm_scores - num_final_scores
print(f"{dropped_students} students must have dropped the class.")

midterm_range = min(midterm_scores) * max(midterm_scores)
final_range = min(final_scores) * max(final_scores)

print(f"midterm range: {midterm_range}")
print(f"final range: {final_range}")

midterm_avg = sum(midterm_scores) / len(midterm_scores)
final_avg = sum(final_scores) / len(final_scores)

print(f"average midterm score: {midterm_avg}")
print(f"average final score: {final_avg}")



----new program same result
midterm_scores = [85, 92, 78, 90, 88]
final_scores = [88, 95, 82, 94, 91]

# 1. Finding the Range (Min and Max)
print(f"Midterm Range: {min(midterm_scores)} to {max(midterm_scores)}")
print(f"Final Range: {min(final_scores)} to {max(final_scores)}")

# 2. Calculating Averages
# Formula: Sum of scores divided by the number of scores
midterm_avg = sum(midterm_scores) / len(midterm_scores)
final_avg = sum(final_scores) / len(final_scores)

print(f"Average Midterm Score: {midterm_avg}")
print(f"Average Final Score: {final_avg}")

----different version same result----
# Program to calculate statistics from student test scores.
midterm_scores = [99.5, 78.25, 76, 58.5, 100, 87.5, 91, 68, 100]
final_scores = [55, 62, 100, 98.75, 80, 76.5, 85.25]

# Combine the scores into a single list
all_scores = midterm_scores + final_scores

num_midterm_scores = len(midterm_scores)
num_final_scores = len(final_scores)

print(f"{num_midterm_scores} students took the midterm.")
print(f"{num_final_scores} students took the final.")

# Calculate the number of students who took the midterm but not the final
dropped_students = num_midterm_scores - num_final_scores
print(f"{dropped_students} students must have dropped the class.")

# Find the min and max
lowest_final = min(final_scores)
highest_final = max(final_scores)

print(f"\nFinal scores ranged from {lowest_final} to {highest_final}")

# Calculate the average midterm and final scores
average_midterm_score = sum(midterm_scores) / len(midterm_scores)
average_final_score = sum(final_scores) / len(final_scores)

print(f"\nThe average midterm score was {average_midterm_score:.2f}")
print(f"\nThe average final score was {average_final_score:.2f}")