# JORDAN LOPEZ VILLA (IT-140)
# JOHN WICK:TextBasedGame


# The Definitive Tactical Map
rooms = {
    'Basement': {'North': 'Corridor', 'item': 'Wicks Bag'},
    'Corridor': {'South': 'Basement', 'North': 'Hallway', 'West': 'Armory', 'East': 'Security Hub'},
    'Security Hub': {'West': 'Corridor', 'item': 'Heavy Key'},
    'Armory': {'East': 'Corridor', 'item': 'Tactical Vest'},
    'Hallway': {'South': 'Corridor', 'North': 'Grand Staircase', 'West': 'Gallery', 'East': 'Lounge', 'item': 'Encrypted Tablet'},
    'Gallery': {'East': 'Hallway', 'item': 'Custom Glock 34'},
    'Lounge': {'West': 'Hallway', 'item': 'Gold Coin'},
    'Grand Staircase': {'South': 'Hallway', 'North': 'Helipad', 'item': 'The Pencil'},
    'Helipad': {'South': 'Grand Staircase', 'item': 'Boss'}
}

def start_game():
    # Initialize game state
    current_room = 'Basement'
    inventory = []

    # --- THE CONCIERGE GREETING ---
    print("\n" + "="*50)
    print("[ THE CONTINENTAL: RED CIRCLE PROTOCOL ]")
    print("="*50)
    print("Charon stands before you in the dim light of the basement.")
    print("Charon: 'Good evening, Mr. Wick. It is a pleasure to see you again.'")
    print("Charon: 'Your gear is buried here. The Adjudicator awaits on the roof.'")

    # ONE MAIN LOOP
    while True:
        # 1. DISPLAY STATUS
        print("\n" + "-"*50)
        print(f"CURRENT LOCATION: [{current_room.upper()}]")
        print(f"STATUS (Inventory): {inventory}")
        print("-"*50)

        # 2. SHOW OPTIONS (Flat design, no nested loops)
        item_in_room = rooms[current_room].get('item')
        
        # We use list() to show available directions without a for-loop
        available_moves = list(rooms[current_room].keys())
        if 'item' in available_moves: 
            available_moves.remove('item')
            
        print(f"TACTICAL OPTIONS:")
        print(f" > Move: {available_moves}")
        
        if item_in_room and item_in_room != 'Boss':
            print(f" > Get: {item_in_room}")

        # 3. PLAYER INPUT
        user_input = input("\nCharon asks: 'What is your move, sir?' ").strip().title().split()
        
        if not user_input:
            continue
            
        action = user_input[0]
        target = " ".join(user_input[1:])

        # 4. LOGIC PROCESSING
        print("\n" + "*"*30)

        # Handle Movement
        if action == 'Move':
            # Special Shortcut Logic (Gold Coin check)
            if target == 'Secret Door' and current_room == 'Lounge' and 'Gold Coin' in inventory:
                current_room = 'Helipad'
                print(">> [ACTION] You present the coin. The hidden passage opens.")
            
            # Standard Movement Logic
            elif target in rooms[current_room]:
                current_room = rooms[current_room][target]
                print(f">> [ACTION] Moving to the {current_room}...")
            
            else:
                print(">> [ERROR] Charon: 'That path is blocked, sir.'")

        # Handle Items
        elif action == 'Get':
            if item_in_room and target == item_in_room:
                inventory.append(target)
                rooms[current_room]['item'] = None
                print(f">> [ACTION] Retrieved: {target}")
            else:
                print(">> [ERROR] That item is not here.")
        
        else:
            print(">> [ERROR] Invalid command. Use 'Move [Dir]' or 'Get [Item]'.")

        # 5. EXIT CONDITIONS (Win/Loss)
        if current_room == 'Helipad':
            print("\n*** FINAL CONFRONTATION: THE ADJUDICATOR ***")
            # Winning condition: 6 items collected + starting bag = 7 total
            if len(inventory) >= 7:
                print("You stand before the Adjudicator, fully armed. The contract is closed.")
                print("MISSION ACCOMPLISHED.")
            else:
                print("You face the Adjudicator unprepared. The High Table revokes your status.")
                print("GAME OVER.")
            break 

# Run the program
if __name__ == "__main__":
    start_game()