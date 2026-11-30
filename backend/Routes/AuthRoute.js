const {
  SendSignupOtp,
  VerifySignupOtp,
  ResendOtp,
  Signup,
  Login,
  Logout,
} = require("../Controllers/AuthController");
const { userVerification } = require("../Middlewares/AuthMiddleware");
const router = require("express").Router();

// 2-Step OTP Verification Routes
router.post("/send-signup-otp", SendSignupOtp);
router.post("/verify-signup-otp", VerifySignupOtp);
router.post("/resend-otp", ResendOtp);

// Standard Auth Routes
router.post("/signup", Signup);
router.post("/login", Login);
router.post("/logout", Logout);
router.post("/", userVerification);

module.exports = router;
