
print("===== CAESAR CIPHER TOOL =====")
print("1. Encryption")
print("2. Decryption")

choice = input("Enter your choice: ")
message = input("Enter your message: ")

shift = 3
result = ""

for letter in message:
    if letter.isalpha():
        if choice == "1":
            new_letter = chr((ord(letter.upper()) - 65 + shift) % 26 + 65)
        elif choice == "2":
            new_letter = chr((ord(letter.upper()) - 65 - shift) % 26 + 65)
        else:
            print("Invalid choice")
            break

        result += new_letter
    else:
        result += letter

if choice == "1":
    print("Encrypted Message:", result)
elif choice == "2":
    print("Decrypted Message:", result)

