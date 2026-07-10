const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { findByName } = require("./userStore");

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-me";
const JWT_EXPIRES_IN = "7d";

async function login({ name, password }) {
  if (!name || !password) throw new Error("name and password are required");
  const user = findByName(name);
  if (!user) throw new Error("invalid credentials");

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) throw new Error("invalid credentials");

  const token = jwt.sign(
    { sub: user.id, name: user.name, email: user.email },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN },
  );
  return { token, user: { id: user.id, name: user.name, email: user.email } };
}

function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (err) {
    return null;
  }
}

module.exports = { login, verifyToken };
