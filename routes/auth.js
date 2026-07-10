const express = require("express");
const router = express.Router();

const { signup } = require("../services/signup");
const { login } = require("../services/login");

// POST /api/signup { name, email, password }
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body || {};
    const user = await signup({ name, email, password });
    res.json({ user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// POST /api/login { name, password }
router.post("/login", async (req, res) => {
  try {
    const { name, password } = req.body || {};
    const result = await login({ name, password });
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
