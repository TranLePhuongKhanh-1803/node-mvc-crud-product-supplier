const express = require('express');
const router = express.Router();
const auth = require('../controllers/authController');
const { isNotLoggedIn, isLoggedIn } = require('../middlewares/auth');

router.get('/register', isNotLoggedIn, auth.registerForm);
router.post('/register', isNotLoggedIn, auth.register);
router.get('/login', isNotLoggedIn, auth.loginForm);
router.post('/login', isNotLoggedIn, auth.login);
router.get('/logout', isLoggedIn, auth.logout);

module.exports = router;