# Version 1
rooms = {
    'Basement': {'North': 'Corridor', 'item': 'Wicks Bag'},
    'Corridor': {'South': 'Basement', 'North': 'Hallway', 'West': 'Armory', 'East': 'Security Hub', 'item': None},
    'Security Hub': {'West': 'Corridor', 'item': 'Heavy Key'},
    'Armory': {'East': 'Corridor', 'item': 'Tactical Vest'},
    'Hallway': {'South': 'Corridor', 'North': 'Grand Staircase', 'West': 'Gallery', 'East': 'Lounge', 'item': 'Encrypted Tablet'},
    'Gallery': {'East': 'Hallway', 'item': 'Custom Glock 34'},
    'Lounge': {'West': 'Hallway', 'item': 'Gold Coin'}, # The Shortcut starts here
    'Grand Staircase': {'South': 'Hallway', 'North': 'Helipad', 'item': 'The Pencil'},
    'Helipad': {'South': 'Grand Staircase', 'item': 'Boss'}
}

current_room = 'Basement'
inventory = []

while True:
    print(f"\nLOCATION: {current_room} | INVENTORY: {inventory}")
    
    # 1. Generate standard moves
    available_moves = [d for d in rooms[current_room] if d != 'item']
    current_item = rooms[current_room].get('item')

    # 2. Check for the Secret Shortcut (Special Condition)
    can_use_shortcut = False
    if current_room == 'Lounge' and 'Gold Coin' in inventory:
        can_use_shortcut = True
        print(" [!] The bartender nods at your Gold Coin. A secret door behind the bar is open.")
        print(" - Move Secret Door (Direct to Helipad)")

    # Display standard options
    print("COMMANDS: " + ", ".join([f"Move {m}" for m in available_moves]))
    if current_item and current_item != 'Boss':
        print(f"COMMANDS: Get {current_item}")

    user_input = input("\nWhat is your next move Mr. Wick? ").strip().title()

    # 3. Handle Shortcut Logic
    if user_input == "Mr.Wick, Move Secret Door" and can_use_shortcut:
        current_room = 'Helipad'
        print(">> You slide the coin across the bar and step through the hidden passage...")
    
    # 4. Standard Movement Logic
    elif user_input.startswith("Move"):
        direction = user_input.replace("Move ", "")
        if direction in available_moves:
            current_room = rooms[current_room][direction]
        else:
            print(">> You can't go that way Mr. Wick.")

    # 5. Item Collection Logic
    elif user_input.startswith("Get"):
        item_name = user_input.replace("Get ", "")
        if item_name == current_item:
            inventory.append(item_name)
            rooms[current_room]['item'] = None
            print(f">> Retrieved: {item_name}")
        else:
            print(">> Item not found.")

    # 6. Win/Loss Condition
    if current_room == 'Helipad':
        print("\n*** HELIPAD: THE ADJUDICATOR ***")
        # Check if they have all items (The "True" Ending)
        if len(inventory) == 7:
            print("Mission Success: The High Table has been silenced.")
        else:
            print("You took the shortcut but forgot your gear Mr. Wick. You are outmatched.")
            print("GAME OVER.")
        break
   # 'Armory': {'East': 'Corridor', 'item': 'Tactical Vest'},
    # ... and so on

rooms = {    'Basement': {'North': 'Corridor', 'item': 'Wicks Bag'},
    'Corridor': {'South': 'Basement', 'North': 'Hallway', 'West': 'Armory', 'East': 'Security Hub', 'item': None},
    'Security Hub': {'West': 'Corridor', 'item': 'Heavy Key'},
    'Armory': {'East': 'Corridor', 'item': 'Tactical Vest'},
    'Hallway': {'South': 'Corridor', 'North': 'Grand Staircase', 'West': 'Gallery', 'East': 'Lounge', 'item': 'Encrypted Tablet'},
    'Gallery': {'East': 'Hallway', 'item': 'Custom Glock 34'},
    'Lounge': {'West': 'Hallway', 'item': 'Gold Coin'}, # The Shortcut starts here
    'Grand Staircase': {'South': 'Hallway', 'North': 'Helipad', 'item': 'The Pencil'},
    'Helipad': {'South': 'Grand Staircase', 'item': 'Boss'}
}

current_room = 'Basement'

# Function to show possible moves
def show_possible_moves(room):
    # This looks at the room and finds any key that isn't the 'item'
    exits = [direction for direction in rooms[room] if direction != 'item']
    print(f"From here, you can move: {', '.join(exits)}")

# Example Movement Execution
show_possible_moves(current_room)
choice = input("Which direction? ").title() # e.g., 'North'

if choice in rooms[current_room]:
    current_room = rooms[current_room][choice]
    print(f"You arrived at the {current_room}.")
else:
    print("Blocked. You cannot move that way Mr. Wick.")

inventory = []
# Function to pick up items
def pick_up_item(room):
    item = rooms[room].get('item')
    if item:
        inventory.append(item)
        rooms[room]['item'] = None
        print(f"You picked up: {item}")
    else:
        print("No items to pick up here Mr.Wick.")