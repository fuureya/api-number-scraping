const jwt = require("jsonwebtoken");
const { SECRET_KEY } = require("../config/jwt");

exports.noAuth = (req, res) => {
  res.json({ message: "Selamat datang no auth 🚀" });
};

exports.login = (req, res) => {
  console.log(req.body);
  const { username, password } = req.body;

  if (username === "admin" && password === "1234") {
    const token = jwt.sign({ user: username }, SECRET_KEY, { expiresIn: "1h" });
    return res.json({ token });
  }

  res.status(401).json({ message: "Username atau password salah" });
};

exports.auth = (req, res) => {
  res.json({ message: `Halo ${req.user.user}, ini data rahasia 🔐` });
};
