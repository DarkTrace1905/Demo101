#Module 6 assignment
#Jordan Lopez Villa 
# ROOMS DICTIONARY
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

    print("\n" + "="*50)
    print("[ THE CONTINENTAL: RED CIRCLE PROTOCOL ]")
    print("="*50)
    print("Charon: 'The Adjudicator awaits on the roof, sir.'")

    while True:
        # 1. DISPLAY STATUS
        print(f"\nLOCATION: [{current_room.upper()}] | INVENTORY: {inventory}")
        
        item_in_room = rooms[current_room].get('item')
        available_moves = list(rooms[current_room].keys())
        if 'item' in available_moves: available_moves.remove('item')
            
        print(f"MOVES: {available_moves}")
        if item_in_room and item_in_room != 'Boss':
            print(f"ITEM: {item_in_room}")

        # 2. PLAYER INPUT
        user_input = input("\nAction (Move/Get): ").strip().title().split()
        if not user_input: continue
            
        action = user_input[0]
        target = " ".join(user_input[1:])

        # 3. LOGIC
        if action == 'Move':
            if target == 'Secret Door' and current_room == 'Lounge' and 'Gold Coin' in inventory:
                current_room = 'Helipad'
            elif target in rooms[current_room]:
                current_room = rooms[current_room][target]
            else:
                print(">> ERROR: Path blocked.")

        elif action == 'Get':
            if item_in_room and target == item_in_room:
                inventory.append(target)
                rooms[current_room]['item'] = None
                print(f">> Retrieved: {target}")
            else:
                print(">> ERROR: Item not found.")

        # 4. END CONDITIONS
        if current_room == 'Helipad':
            if len(inventory) >= 7:
                print("\nMISSION ACCOMPLISHED. The contract is closed.")
            else:
                print("\nGAME OVER. You were unprepared.")
            break

start_game()

