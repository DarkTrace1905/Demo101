#JohnWickGameV2
# The Definitive Map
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

def  start_game():
    current_room = 'Basement'
    inventory = []

    # --- THE CONCIERGE GREETING ---
    print("\n[ THE CONTINENTAL: RED CIRCLE PROTOCOL ]")
    print("-" * 40)
    print("Charon: 'Good evening, Mr. Wick. It is a pleasure to see you again.'")
    print("Charon: 'I have prepared the facility for your arrival.'")

    while True:
        # 1. Show current status
        print(f"\nCURRENT LOCATION: {current_room}")
        print(f"INVENTORY: {inventory}")

        # 2. Dynamically find available directions
        # This looks at our dictionary and identifies keys like 'North' or 'West'
        exits = [direction for direction in rooms[current_room] if direction != 'item']
        print(f"AVAILABLE EXITS: {', '.join(exits)}")

        # 3. Item check
        item_in_room = rooms[current_room].get('item')
        if item_in_room and item_in_room != 'Boss':
            print(f"YOU SEE: {item_in_room}")

        # 4. Input from player
        command = input("\nCharon asks: 'What is your move, sir?' ").strip().title().split()

        if not command: continue
        action = command[0] # 'Move' or 'Get'
        target = " ".join(command[1:]) # 'North' or 'Wicks Bag'

        # --- MOVEMENT LOGIC ---
        if action == 'Move':
            if target == 'Secret Door' and current_room == 'Lounge' and 'Gold Coin' in inventory:
                current_room = 'Helipad'
                print(">> You use the Gold Coin. Charon opens the secret passage to the Helipad.")
            elif target in exits:
                current_room = rooms[current_room][target]
                print(f">> Moving {target}...")
            else:
                print(">> Charon: 'I am afraid that path is blocked, sir.'")

        # --- ITEM LOGIC ---
        elif action == 'Get':
            if target == item_in_room:
                inventory.append(target)
                rooms[current_room]['item'] = None
                print(f">> You picked up: {target}")
            else:
                print(">> That item is not here.")

        # --- WIN/LOSS CHECK ---
        if current_room == 'Helipad':
            print("\n*** HELIPAD: THE ADJUDICATOR ***")
            if len(inventory) >= 7: # All items collected
                print("You were prepared. The Adjudicator is dealt with. You are free.")
            else:
                print("You arrived without your gear. The High Table has retired you.")
            break

# Run the program
start_game()