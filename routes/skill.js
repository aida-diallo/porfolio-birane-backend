const express = require('express');
const db = require('../config/db');
const auth = require('../middleware/auth');
const router = express.Router();

const COLLECTION = 'skills';

router.get('/', (req, res) => {
  try {
    const skills = db.findAll(COLLECTION, { category: 1, order: 1 });
    res.json(skills);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

router.post('/', auth, (req, res) => {
  try {
    const skill = db.create(COLLECTION, req.body);
    res.status(201).json(skill);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

router.put('/:id', auth, (req, res) => {
  try {
    const skill = db.updateById(COLLECTION, req.params.id, req.body);
    res.json(skill);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

router.delete('/:id', auth, (req, res) => {
  try {
    db.deleteById(COLLECTION, req.params.id);
    res.json({ message: 'Compétence supprimée' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

module.exports = router;
