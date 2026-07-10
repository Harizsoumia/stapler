const bcrypt = require("bcryptjs");
const { createUser, findByEmail, findByName } = require("./userStore");

async function signup({ name, email, password }) {
  if (!name || !email || !password) {
    throw new Error("name, email and password are required");
  }
  if (findByName(name)) throw new Error("name already taken");
  if (findByEmail(email)) throw new Error("email already registered");

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  const user = createUser({ name, email, passwordHash: hash });
  // Return user without passwordHash
  const { passwordHash, ...out } = user;
  return out;
}

module.exports = { signup };
