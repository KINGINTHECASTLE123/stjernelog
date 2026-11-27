import bcrypt from "bcrypt";

const saltRounds = 14;

export async function hashPassword(plaintextPassword) {
  return await bcrypt.hash(plaintextPassword, saltRounds);
}

export async function comparePassword(plaintextPassword, hashedPassword) {
  return await bcrypt.compare(plaintextPassword, hashedPassword);
}
