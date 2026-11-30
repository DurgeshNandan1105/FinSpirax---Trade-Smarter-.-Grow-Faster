const User = require("../model/UserModel");
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.TOKEN_KEY || "abbjdddoododahhahha";

module.exports.userVerification = (req, res) => {
  const token = req.cookies.token;
  if (!token) {
    return res.json({ status: false, message: "No token provided" });
  }
  jwt.verify(token, JWT_SECRET, async (err, data) => {
    if (err) {
      return res.json({ status: false, message: "Invalid or expired token" });
    } else {
      try {
        const user = await User.findById(data.id);
        if (user) {
          return res.json({
            status: true,
            user: user.username,
            email: user.email,
            id: user._id,
          });
        } else {
          return res.json({ status: false, message: "User not found" });
        }
      } catch (e) {
        return res.json({ status: false, message: "Server error" });
      }
    }
  });
};
