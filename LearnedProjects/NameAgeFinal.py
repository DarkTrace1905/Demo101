import datetime

 def calculate_birth_year():
    # Prompt user for name and age
  user_name = input("What is your name? ")
  user_age = int(input("How old are you? "))

   # Get the current year automatically
    current_year = datetime.date.today().year
  birth_year = current_year - user_age

    # Display the result
  print(f"\nHello {user_name}! You were born in {birth_year}.{RESET}")

 if __name__ == "__main__":
    calculate_birth_year()