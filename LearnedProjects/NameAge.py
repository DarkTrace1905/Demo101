""" # import datetime
 def calculate_birth_year():
    # Prompt user for name and age (comment)
   user_name = input("What is your name? ")
  user_age = int(input("How old are you? "))

    # Get the current year automatically
    current_year = datetime.date.today().year
  birth_year = current_year - user_age

    # Display the result (comment)
   print(f"\nHello {user_name}! You were born in {birth_year}.")

 if __name__ == "__main__":
    calculate_birth_year()

"""
""" ####-----Version ___2 __ color###
import datetime

def calculate_birth_year():
    # ANSI escape sequences for bold text
    BLUE = '\033[94m'
    RESET = '\033[0m'


    # Prompt user for name and age
    user_name = input("What is your name? ")
    user_age = int(input("How old are you? "))

    # Get the current year
    current_year = datetime.date.today().year
    birth_year = current_year - user_age

    # Display the result in bold
    # The {BOLD} starts the formatting and {END} resets it
    print(f"\n{BOLD}{BLUE}Hello {user_name}! You were born in {birth_year}.{RESET}")

if __name__ == "__main__":
    calculate_birth_year()

"""
###_______Version 3______w color/Quit command____#####

"""  import datetime


def calculate_birth_year():
    # ANSI escape sequences for formatting
    BOLD = '\033[1m'
    BLUE = '\033[94m'
    GREEN = '\033[92m'
    RESET = '\033[0m'

    print(f"{BOLD}--- Birth Year Calculator ---{RESET}")

    while True:
        user_name = input("\nWhat is your name?: ")

        # Check if the user wants to exit
        if user_name.lower() == 'quit':
            print(f"{GREEN}Goodbye!{RESET}")
            break

        try:
            user_age = int(input("How old are you? "))

            # Get the current year
            current_year = datetime.date.today().year
            birth_year = current_year - user_age

            # Display the result in BOLD and BLUE
            print(f"{BOLD}{BLUE}Hello {user_name}! You were born in {birth_year}.{RESET}")
            print(f"{BOLD}{GREEN}Well done!{RESET} (Would you like to continue? or type 'quit' to exit)")

        except ValueError:
            # Error handling if age is not a number
            print(f"{BOLD}\033[91mError: Please enter a valid number for your age.{RESET}")


if __name__ == "__main__":
    calculate_birth_year()
"""

import datetime


def calculate_birth_year():
    # ANSI escape sequences for formatting
    BOLD = '\033[1m'
    BLUE = '\033[94m'
    RESET = '\033[0m'
    RED = '\033[91m'

    keep_going = "yes"

    # The loop continues as long as keep_going is "yes"
    while keep_going.lower() == "yes":
        user_name = input("\nWhat is your name? ")

        try:
            user_age = int(input("How old are you? "))

            # Logic to determine birth year
            current_year = datetime.date.today().year
            birth_year = current_year - user_age

            # Bold and Blue output
            print(f"\n{BOLD}{BLUE}Hello {user_name}! You were born in {birth_year}.{RESET}")

        except ValueError:
            print(f"{BOLD}Error: Please enter a number for your age.{RESET}")

        # Prompt to continue using if/else logic
        choice = input("\nWould you like to continue? (yes/no): ")

        if choice.lower() == "yes":
            keep_going = "yes"
        else:
            print(f"{BOLD}{RED}Goodbye!{RESET}")
            keep_going = "no"


if __name__ == "__main__":
    calculate_birth_year()