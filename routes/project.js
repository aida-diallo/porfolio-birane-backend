const express = require('express');
const db = require('../config/db');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const router = express.Router();

const COLLECTION = 'projects';

router.get('/', (req, res) => {
  try {
    const projects = db.findAll(COLLECTION, { order: 1, createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

router.post('/', auth, upload.single('image'), (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.image = '/uploads/' + req.file.filename;
    }
    if (typeof data.tags === 'string') {
      data.tags = data.tags.split(',').map(t => t.trim());
    }
    const project = db.create(COLLECTION, data);
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

router.put('/:id', auth, upload.single('image'), (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.image = '/uploads/' + req.file.filename;
    }
    if (typeof data.tags === 'string') {
      data.tags = data.tags.split(',').map(t => t.trim());
    }
    const project = db.updateById(COLLECTION, req.params.id, data);
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

router.delete('/:id', auth, (req, res) => {
  try {
    db.deleteById(COLLECTION, req.params.id);
    res.json({ message: 'Projet supprimé' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

module.exports = router;
