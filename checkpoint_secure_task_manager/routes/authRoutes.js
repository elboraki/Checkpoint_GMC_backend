const express = require("express");
const rateLimit = require("express-rate-limit");
const passport = require("../config/passport");

const authController = require("../controllers/authController");
const verifyToken = require("../middlewares/verifyToken");

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: {
    status: "fail",
    message: "Too many login attempts. Please try again in 15 minutes.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

router.post("/signup", authController.signup);
router.post("/login", loginLimiter, authController.login);
router.get("/logout", authController.logout);

router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"], session: false })
);

router.get(
  "/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: "/" }),
  authController.googleCallback
);

router.get("/me", verifyToken, authController.getMe);

module.exports = router;
