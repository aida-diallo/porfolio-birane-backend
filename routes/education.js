const express = require('express');
const db = require('../config/db');
const auth = require('../middleware/auth');
const router = express.Router();

const COLLECTION = 'education';

router.get('/', (req, res) => {
  try {
    const education = db.findAll(COLLECTION, { order: 1, createdAt: -1 });
    res.json(education);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

router.post('/', auth, (req, res) => {
  try {
    const education = db.create(COLLECTION, req.body);
    res.status(201).json(education);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

router.put('/:id', auth, (req, res) => {
  try {
    const education = db.updateById(COLLECTION, req.params.id, req.body);
    res.json(education);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

router.delete('/:id', auth, (req, res) => {
  try {
    db.deleteById(COLLECTION, req.params.id);
    res.json({ message: 'Formation supprimée' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

module.exports = router;
