const express = require('express');
const db = require('../config/db');
const auth = require('../middleware/auth');
const router = express.Router();

const COLLECTION = 'experiences';

router.get('/', (req, res) => {
  try {
    const experiences = db.findAll(COLLECTION, { order: 1, createdAt: -1 });
    res.json(experiences);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

router.post('/', auth, (req, res) => {
  try {
    const experience = db.create(COLLECTION, req.body);
    res.status(201).json(experience);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

router.put('/:id', auth, (req, res) => {
  try {
    const experience = db.updateById(COLLECTION, req.params.id, req.body);
    res.json(experience);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

router.delete('/:id', auth, (req, res) => {
  try {
    db.deleteById(COLLECTION, req.params.id);
    res.json({ message: 'Expérience supprimée' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

module.exports = router;
