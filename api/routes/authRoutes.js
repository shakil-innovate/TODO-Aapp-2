const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const {
  register,
  login,
  refreshToken,
  logout,
} = require("../controllers/authController");

router.post("/register", register);
router.post("/login", login);
router.post("/refresh", refreshToken);
router.post("/logout", auth, logout);

module.exports = router;