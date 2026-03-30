const express = require('express');
const db = require('../config/db');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const router = express.Router();

const COLLECTION = 'profile';

// Get profile (public)
router.get('/', (req, res) => {
  try {
    let profile = db.findAll(COLLECTION)[0];
    if (!profile) {
      profile = db.create(COLLECTION, {
        fullName: 'Birane Fall',
        title: 'Business Developer | Logisticien Gestionnaire de Stock',
        bio: '', email: '', phone: '', location: '',
        photo: '', linkedin: '', github: '', twitter: '', cv: '',
      });
    }
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// Update profile (admin)
router.put('/', auth, upload.fields([{ name: 'photo', maxCount: 1 }, { name: 'cvFile', maxCount: 1 }]), (req, res) => {
  try {
    let profile = db.findAll(COLLECTION)[0];
    if (!profile) {
      profile = db.create(COLLECTION, {});
    }
    const updates = {};
    const fields = ['fullName', 'title', 'bio', 'email', 'phone', 'location', 'linkedin', 'github', 'twitter'];
    fields.forEach(field => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });
    if (req.files?.photo) {
      updates.photo = '/uploads/' + req.files.photo[0].filename;
    }
    if (req.files?.cvFile) {
      updates.cv = '/uploads/' + req.files.cvFile[0].filename;
    }
    const updated = db.updateById(COLLECTION, profile._id, updates);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

module.exports = router;
