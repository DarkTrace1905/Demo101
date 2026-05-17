# ==========================================
# JOHN WICK: THE RED CIRCLE PROTOCOL
# ==========================================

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
    current_room = 'Basement'
    inventory = []

    # --- THE CONCIERGE GREETING ---
    print("\n" + "="*50)
    print("[ THE CONTINENTAL: RED CIRCLE PROTOCOL ]")
    print("="*50)
    print("Charon stands before you in the dim light of the basement.")
    print("Charon: 'Good evening, Mr. Wick. It is a pleasure to see you again.'")
    print("Charon: 'Your gear is buried here. The Adjudicator awaits on the roof.'")

    # --- MAIN GAME LOOP ---
    while True:
        print("\n" + "-"*50)
        print(f"CURRENT LOCATION: [{current_room.upper()}]")
        print(f"STATUS (Inventory): {inventory}")
        print("-"*50)

        # --- DYNAMIC MENU DISPLAY (Updated for Destinations) ---
        print("TACTICAL OPTIONS:")

        # 1. Loop through directions and show destinations
        available_exits = []
        # We look at both the key (direction) and value (destination room)
        for direction, destination in rooms[current_room].items():
            if direction != 'item':
                 print(f"  > Move {direction:<6} --> leads to the [{destination}]")
                 available_exits.append(direction)

        # 2. Show Secret Shortcut if applicable
        if current_room == 'Lounge' and 'Gold Coin' in inventory:
             print("  > Move Secret Door --> leads to the [Helipad] (Shortcut)")

        # 3. Show Item if available
        item_in_room = rooms[current_room].get('item')
        if item_in_room and item_in_room != 'Boss':
            print(f"  > Get {item_in_room:<6}")

        # --- PLAYER INPUT ---
        command = input("\nCharon asks: 'What is your move, sir?' ").strip().title().split()

        if not command: continue
        action = command[0] # e.g., 'Move' or 'Get'
        target = " ".join(command[1:]) # e.g., 'North' or 'Tactical Vest'

        # --- LOGIC PROCESSING ---
        print("\n" + "*"*30)

        if action == 'Move':
            # Handle Shortcut
            if target == 'Secret Door' and current_room == 'Lounge' and 'Gold Coin' in inventory:
                current_room = 'Helipad'
                print(">> [ACTION] You present the coin. The hidden passage opens.")
            # Handle Normal Movement
            elif target in available_exits:
                dest = rooms[current_room][target]
                print(f">> [ACTION] Moving {target} into the {dest}...")
                current_room = dest
            # Handle Errors
            else:
                print(">> [ERROR] Charon: 'That path is blocked, sir.'")

        elif action == 'Get':
            if target == item_in_room:
                inventory.append(target)
                rooms[current_room]['item'] = None
                print(f">> [ACTION] Retrieved: {target}")
            else:
                print(">> [ERROR] That item is not here.")
        else:
             print(">> [ERROR] Invalid command. Use 'Move [Dir]' or 'Get [Item]'.")

        # --- WIN/LOSS CONDITION ---
        if current_room == 'Helipad':
            print("\n*** FINAL CONFRONTATION: THE ADJUDICATOR ***")
            # Check for 7 items (6 items + the starting bag)
            if len(inventory) >= 7:
                print("You stand before the Adjudicator, fully armed. The contract is closed.")
                print("MISSION ACCOMPLISHED.")
            else:
                print("You face the Adjudicator unprepared. The High Table revokes your status permanently.")
                print("GAME OVER.")
            break # Exit the game loop

# Run the program
start_game()