const jwt = require('jsonwebtoken');
const db = require('../../database/db.config');
const config = require('../../config/config');

const signToken = (userId) =>
  jwt.sign({ id: userId }, config.JWT_SECRET, { expiresIn: config.JWT_EXPIRES_IN });

exports.register = async (req, res, next) => {
  try {
    const { username, password, role } = req.body;
    const existing = await db.users.findOne({ username });
    if (existing) return res.status(400).json({ success: false, message: 'Username déjà utilisé' });
    const user = await db.users.create({ username, password, role });
    const token = signToken(user._id);
    res.status(201).json({ success: true, token, user });
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ success: false, message: err.message });
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ success: false, message: 'Username et mot de passe requis' });
    const user = await db.users.findOne({ username });
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ success: false, message: 'Identifiants incorrects' });
    const token = signToken(user._id);
    res.json({ success: true, token, user });
  } catch (err) { next(err); }
};

exports.me = async (req, res) => {
  res.json({ success: true, user: req.user });
};
