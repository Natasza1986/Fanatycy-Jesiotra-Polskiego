const User = require('../models/userModel');
const { hashPassword, verifyPassword } = require('../crypto/hash');
const { encrypt } = require('../crypto/encrypt');

exports.loginForm = (req, res) => res.render('pages/auth/login', { error: null });
exports.registerForm = (req, res) => res.render('pages/auth/register', { error: null });

exports.login = async (req, res) => {
  const user = await User.findUserByEmail(req.body.email);
  if (!user || !verifyPassword(req.body.password, user.passwordHash)) {
    return res.render('pages/auth/login', { error: 'Nieprawidłowy email lub hasło.' });
  }
  req.session.user = { id: user._id.toString(), email: user.email, role: user.role, name: user.name };
  if (user.role === 'admin') return res.redirect('/admin');
  res.redirect(user.role === 'seller' ? '/seller/products' : '/products');
};

exports.register = async (req, res) => {
  const existing = await User.findUserByEmail(req.body.email);
  if (existing) return res.render('pages/auth/register', { error: 'Ten email jest już zajęty.' });
  await User.createUser({
    name: req.body.name,
    email: req.body.email,
    passwordHash: hashPassword(req.body.password),
    role: 'customer',
    addressEncrypted: encrypt(req.body.address || ''),
    createdAt: new Date()
  });
  res.redirect('/auth/login');
};

exports.logout = (req, res) => req.session.destroy(() => res.redirect('/products'));
