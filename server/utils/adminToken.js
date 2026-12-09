const crypto = require("crypto");

const EIGHT_HOURS = 28800000;

function sha(value) {
  return crypto.createHash("sha256").update(String(value)).digest();
}

// Constant-time comparison so the secret can't be guessed by timing
function safeEqual(a, b) {
  return crypto.timingSafeEqual(sha(a), sha(b));
}

function sign(body) {
  return crypto
    .createHmac("sha256", process.env.ADMIN_TOKEN_SECRET)
    .update(body)
    .digest("base64url");
}

function signAdminToken(payload) {
  const body = Buffer.from(
    JSON.stringify({ ...payload, role: "admin", exp: Date.now() + EIGHT_HOURS })
  ).toString("base64url");
  return `${body}.${sign(body)}`;
}

function verifyAdminToken(token) {
  try {
    const [body, sig] = String(token).split(".");
    if (!body || !sig) return null;
    const expected = sign(body);
    if (sig.length !== expected.length) return null;
    if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
    const data = JSON.parse(Buffer.from(body, "base64url").toString());
    if (data.role !== "admin" || data.exp < Date.now()) return null;
    return data;
  } catch (e) {
    return null;
  }
}

module.exports = { safeEqual, signAdminToken, verifyAdminToken };
