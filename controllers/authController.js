const User = require('../models/User');
const bcrypt = require('bcrypt');

exports.registerForm = (req, res) => res.render('auth/register', { error: null });
exports.loginForm = (req, res) => res.render('auth/login', { error: null });

exports.register = async(req, res) => {
    const { username, password, email, phone } = req.body;
    const hash = await bcrypt.hash(password, 10);
    try {
        await User.create({ username, passwordHash: hash, email, phone });
        res.redirect('/login');
    } catch (err) {
        res.render('auth/register', { error: err.message });
    }
};

exports.login = async(req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.render('auth/login', { error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.render('auth/login', { error: 'Invalid credentials' });
    req.session.user = { id: user._id, username: user.username };
    res.redirect('/');
};

exports.logout = (req, res) => {
    req.session.destroy(() => res.redirect('/login'));
};