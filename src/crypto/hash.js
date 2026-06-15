const crypto = require('crypto');
function getSalt() {
  const raw = process.env.SALT || 'dc94724d6e3088a2613a272cbb5a20f3';
  const salt = Buffer.from(raw.trim(), 'hex');
  if (salt.length !== 16) throw new Error('SALT must be 16 bytes in hex');
  return salt;
}
function hashPassword(password) { return crypto.scryptSync(password, getSalt(), 64).toString('hex'); }
function verifyPassword(password, stored) { return hashPassword(password) === stored; }
module.exports = { hashPassword, verifyPassword };
