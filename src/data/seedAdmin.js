const User = require('../models/userModel');
const { hashPassword } = require('../crypto/hash');
const { encrypt } = require('../crypto/encrypt');

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL || 'admin@portal.pl';
  const password = process.env.ADMIN_PASSWORD || 'admin123';
  const name = process.env.ADMIN_NAME || 'Administrator';

  const existing = await User.findUserByEmail(email);
  if (existing) return;

  await User.createUser({
    name,
    email,
    passwordHash: hashPassword(password),
    role: 'admin',
    addressEncrypted: encrypt('konto administracyjne'),
    createdAt: new Date()
  });
  console.log(`Utworzono konto admina: ${email} / ${password}`);
}

module.exports = seedAdmin;
