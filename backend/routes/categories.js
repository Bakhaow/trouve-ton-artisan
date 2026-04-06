/**
 * Categories API Routes
 * @module routes/categories
 * @requires express
 */

const express = require('express');
const router = express.Router();

/**
 * Sample categories data array.
 * @type {Array<Object>}
 */
const categories = [
  { id: 1, name: 'Bâtiment' },
  { id: 2, name: 'Menuiserie' },
  { id: 3, name: 'Électricité' },
  { id: 4, name: 'Plomberie' },
  { id: 5, name: 'Jardinage' }
];

/**
 * GET /categories - Get all categories
 * @returns {Promise<Array>} Array of all categories
 */
router.get('/', (req, res) => {
  return res.json(categories);
});

/**
 * GET /categories/:id - Get single category
 * @param {string} req.params.id - Category ID
 * @returns {Promise<Object>} The category object
 */
router.get('/:id', (req, res) => {
  const category = categories.find(c => c.id === parseInt(req.params.id));
  
  if (!category) {
    return res.status(404).json({ error: 'Category not found' });
  }
  
  return res.json(category);
});

module.exports = router;