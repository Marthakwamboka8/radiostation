const { verifyAdminToken } = require("../utils/adminToken");

module.exports = function requireAdmin(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  const admin = verifyAdminToken(token);

  if (!admin) {
    return res.status(401).json({ message: "Admin login required." });
  }

  req.admin = admin;
  next();
};
