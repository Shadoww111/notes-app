const jwt = require("jsonwebtoken");
const User = require("../models/User");

module.exports = async (req, res, next) => {
  try {
    const header = req.header("Authorization");
    if (!header?.startsWith("Bearer "))
      return res.status(401).json({ msg: "no token" });

    const decoded = jwt.verify(header.split(" ")[1], process.env.JWT_SECRET);
    const user = await User.findByPk(decoded.id);
    if (!user) return res.status(401).json({ msg: "invalid token" });

    req.user = user;
    next();
  } catch (e) {
    res.status(401).json({ msg: "token expired or invalid" });
  }
};
