"""
Script para generar y verificar el cifrado de sustitución
Cifrado usado: Desplazamiento de 3 posiciones en el alfabeto español
"""

def create_cipher_map(alphabet, cipher):
    """Crea el mapeo de cifrado"""
    return {alphabet[i]: cipher[i] for i in range(len(alphabet))}

def encrypt_message(message, cipher_map):
    """Cifra un mensaje usando el mapa de cifrado"""
    return ''.join(cipher_map.get(char.upper(), char) for char in message)

def decrypt_message(message, cipher_map):
    """Descifra un mensaje"""
    reverse_map = {v: k for k, v in cipher_map.items()}
    return ''.join(reverse_map.get(char.upper(), char) for char in message)

ALPHABET = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'
CIPHER =   'DEFGHIJKLMNÑOPQRSTUVWXYZABC'

cipher_map = create_cipher_map(ALPHABET, CIPHER)

# Mensajes del juego
messages = {
    'challenge_1': 'BUSCA EN CASA',
    'challenge_5': 'VICTORIA'
}

print("=== CIFRADO DE SUSTITUCIÓN - OPERACIÓN CRIMSON ===\n")
print(f"Alfabeto original: {ALPHABET}")
print(f"Alfabeto cifrado:  {CIPHER}")
print("(Desplazamiento de 3 posiciones)\n")

print("=== TABLA DE CIFRADO ===")
for i in range(len(ALPHABET)):
    print(f"{ALPHABET[i]} → {CIPHER[i]}", end="  ")
    if (i + 1) % 7 == 0:
        print()
print("\n")

print("=== MENSAJES CIFRADOS ===")
for key, message in messages.items():
    encrypted = encrypt_message(message, cipher_map)
    print(f"{key}: '{message}' → '{encrypted}'")

print("\n=== VERIFICACIÓN DE DESCIFRADO ===")
test_encrypted = "EXVFD HP FDVD"
decrypted = decrypt_message(test_encrypted, cipher_map)
print(f"Mensaje cifrado: {test_encrypted}")
print(f"Mensaje descifrado: {decrypted}")
print(f"¿Es correcto? {decrypted == 'BUSCA EN CASA'}")

test_encrypted_2 = "YLFWRULD"
decrypted_2 = decrypt_message(test_encrypted_2, cipher_map)
print(f"\nMensaje cifrado: {test_encrypted_2}")
print(f"Mensaje descifrado: {decrypted_2}")
print(f"¿Es correcto? {decrypted_2 == 'VICTORIA'}")

# Generar nuevos mensajes cifrados
print("\n=== GENERADOR DE MENSAJES ===")
custom_message = input("Ingresa un mensaje para cifrar (o presiona Enter para saltar): ")
if custom_message:
    encrypted_custom = encrypt_message(custom_message, cipher_map)
    print(f"Mensaje original: {custom_message}")
    print(f"Mensaje cifrado: {encrypted_custom}")
