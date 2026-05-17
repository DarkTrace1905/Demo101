# A 'Mad Libs' style game where user enters nouns,
# verbs, etc., and then a story using those words is output.

# Get user's words
relative = input("Enter a type of relative: ")

food = input("Enter a type of food: ")

adjective = input("Enter an adjective: ")

period = input("Enter a time period in minutes: ")
print()

# Tell the story
print("My", relative, "says eating", food)
print("will make me more", adjective)
print("so now I eat them every", period)