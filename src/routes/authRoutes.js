const router = require('express').Router();
const c = require('../controllers/authController');
router.get('/login', c.loginForm);
router.post('/login', c.login);
router.get('/register', c.registerForm);
router.post('/register', c.register);
router.get('/logout', c.logout);
module.exports = router;
