const LETTERS = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ";
const DIGITS = "23456789";
const SYMBOLS = "!@#$%^&*()-_=+?";

function randomIndex(size: number): number {
  const range = 0x100000000;
  const limit = range - (range % size);
  const buffer = new Uint32Array(1);
  do {
    globalThis.crypto.getRandomValues(buffer);
  } while (buffer[0] >= limit);
  return buffer[0] % size;
}

export function generatePassword({
  length = 20,
  numbers = true,
  symbols = true,
}: {
  length?: number;
  numbers?: boolean;
  symbols?: boolean;
} = {}): string {
  if (!Number.isInteger(length) || length < 12 || length > 64) {
    throw new Error("Choose a password length from 12 to 64.");
  }
  const groups = [LETTERS.slice(0, 25), LETTERS.slice(25)];
  if (numbers) groups.push(DIGITS);
  if (symbols) groups.push(SYMBOLS);
  const alphabet = groups.join("");
  const chars = groups.map((group) => group[randomIndex(group.length)]);
  while (chars.length < length) chars.push(alphabet[randomIndex(alphabet.length)]);
  for (let i = chars.length - 1; i > 0; i -= 1) {
    const j = randomIndex(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}