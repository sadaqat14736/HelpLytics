 const User = require("../Model/authModel");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const auth = async (req, res, next) => {
  try {
    let token;

    // 1. check Authorization header
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    // 2. fallback to cookies
    if (!token && req.cookies.token) {
      token = req.cookies.token;
    }

    if (!token) {
      return res.status(401).send({ message: "Session expired or token missing" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).send({ message: "User not found" });
    }

    req.user = user;
    next();

  } catch (err) {
    return res.status(401).send({ message: "Unauthorized", err: err.message });
  }
};

module.exports = auth;