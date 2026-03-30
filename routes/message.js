const express = require('express');
const nodemailer = require('nodemailer');
const db = require('../config/db');
const auth = require('../middleware/auth');
const router = express.Router();

const COLLECTION = 'messages';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Send message (public)
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    db.create(COLLECTION, { name, email, subject, message, read: false });

    await transporter.sendMail({
      from: `"Portfolio Birane" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO,
      subject: `Portfolio - ${subject || 'Nouveau message'}`,
      html: `
        <h2>Nouveau message depuis le portfolio</h2>
        <p><strong>Nom :</strong> ${name}</p>
        <p><strong>Email :</strong> ${email}</p>
        <p><strong>Sujet :</strong> ${subject || 'Aucun'}</p>
        <p><strong>Message :</strong></p>
        <p>${message}</p>
      `,
    });

    res.status(201).json({ message: 'Message envoyé avec succès' });
  } catch (error) {
    console.error('Erreur envoi email:', error.message);
    res.status(201).json({ message: 'Message enregistré' });
  }
});

// Get all messages (admin)
router.get('/', auth, (req, res) => {
  try {
    const messages = db.findAll(COLLECTION, { createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// Mark as read
router.put('/:id/read', auth, (req, res) => {
  try {
    const message = db.updateById(COLLECTION, req.params.id, { read: true });
    res.json(message);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// Delete message
router.delete('/:id', auth, (req, res) => {
  try {
    db.deleteById(COLLECTION, req.params.id);
    res.json({ message: 'Message supprimé' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

module.exports = router;
