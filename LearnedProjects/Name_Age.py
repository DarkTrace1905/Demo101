import datetime
      #this where the math will be calculated and will be set in bold letters
def calculate_birth_year():
    BOLD = '\033[1m'
    RESET = '\033[0m'
    #This is where the user will input name and age after the question is asked.
    user_name = input("What is your name? ")
    user_age = int(input("How old are you? "))

    current_year = datetime.date.today().year
    birth_year = current_year - user_age

    # Will display user name and year born in Bold
    print(f"\nHello {BOLD}{user_name}{RESET}! You were born in {BOLD}{birth_year}{RESET}.")
if __name__ == "__main__":
    calculate_birth_year()