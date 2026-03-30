const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const db = require('../config/db');
const auth = require('../middleware/auth');
const router = express.Router();

const COLLECTION = 'admins';

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = db.findOne(COLLECTION, { email });
    if (!admin) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
    }
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
    }
    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, admin: { id: admin._id, email: admin.email } });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// Verify token
router.get('/verify', auth, (req, res) => {
  try {
    const admin = db.findById(COLLECTION, req.adminId);
    if (!admin) return res.status(404).json({ message: 'Admin non trouvé' });
    const { password, ...adminData } = admin;
    res.json({ admin: adminData });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

module.exports = router;
