
def mutative_approach(original_list):
    # This modifies the list in place
    new_list = original_list
    new_list.append(4)
    return new_list

def non_mutative_approach(original_list):
    # This creates a new list, leaving the original untouched
    new_list = original_list + [4]
    return new_list

# Test Data
data = [1, 2, 3]

print(f"Initial Data: {data}")

# --- Test Mutative ---
print("\n--- Testing Mutative Approach ---")
mutated = mutative_approach(data)
print(f"Result of function: {mutated}")
print(f"Original data after function call: {data} (OH NO! It changed!)")

# Reset data
data = [1, 2, 3]

# --- Test Non-Mutative ---
print("\n--- Testing Non-Mutative Approach ---")
non_mutated = non_mutative_approach(data)
print(f"Result of function: {non_mutated}")
print(f"Original data after function call: {data} (SAFE! It remained the same.)")
