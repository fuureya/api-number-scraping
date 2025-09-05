const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");
const authenticateToken = require("../middlewares/auth.middleware");

router.get("/no-auth", authController.noAuth);
router.post("/login", authController.login);
router.get("/auth", authenticateToken, authController.auth);

module.exports = router;
