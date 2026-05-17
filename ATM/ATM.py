
print("Welcome to Your Banking System")
Trials = 3
UserPin = 1234

while Trials != 0:
    Pin = int(input("Please Enter Your 4 Digit PIN: "))
    if Pin != UserPin:
        Trials -= 1
        print("Wrong Pin Number, You have", Trials, "Trials Left")
    else:
            UserChoice = input("d: Deposit or w: Withdrawal: ")
            if UserChoice ==  "d":
                UserDeposit = input("Please Enter The Amount You Would Like to Deposit?: ")
                print(UserDeposit, "$ Have Been Deposited Into Your Account")
            if UserChoice ==  "w":
                UserDeposit = input("Please Enter The Amount You Would Like to Withdrawal?: ")
                print(UserDeposit,"$ Have Been Withdrawn From Your Account")
    UserExit = input("Would You Like To Continue? Yes(Y)or No(N): ")
    if UserExit == "N":
                    print("Thank You For Using Your Banking System")
                    break
    else:
         continue