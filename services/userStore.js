// Lightweight in-memory user store. Replace with a real DB for production.
const usersByName = new Map();
const usersByEmail = new Map();

function createUser({ name, email, passwordHash }) {
  const user = {
    id: "user-" + Date.now().toString(36),
    name,
    email,
    passwordHash,
    createdAt: Date.now(),
  };
  usersByName.set(name.toLowerCase(), user);
  usersByEmail.set(email.toLowerCase(), user);
  return user;
}

function findByName(name) {
  return usersByName.get(String(name || "").toLowerCase()) || null;
}

function findByEmail(email) {
  return usersByEmail.get(String(email || "").toLowerCase()) || null;
}

module.exports = { createUser, findByName, findByEmail };
