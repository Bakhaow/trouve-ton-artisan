/**
 * Artisan API Routes
 * @module routes/artisans
 * @requires express
 */

const express = require('express');
const router = express.Router();

/**
 * Sample artisan data array. Can be replaced with MySQL query results.
 * @type {Array<Object>}
 */
const artisans = [
  { id: 1, name: 'Jean Dupont', category: 'Menuiserie', city: 'Lyon', rating: 4.8, about: "Artisan menuisier passionné avec plus de 20 ans d'expérience.", specialty: 'Meubles sur mesure', image: '/placeholder.jpg' },
  { id: 2, name: 'Marie Martin', category: 'Électricité', city: 'Paris', rating: 4.9, about: 'Spécialiste en électricité résidentielle et commerciale.', specialty: 'Installation électrique', image: '/placeholder.jpg' },
  { id: 3, name: 'Pierre Bernard', category: 'Plomberie', city: 'Marseille', rating: 4.7, about: "Artisan plomberie avec expertise dans les systèmes de chauffage.", specialty: 'Chauffage central', image: '/placeholder.jpg' },
  { id: 4, name: 'Sophie Dubois', category: 'Jardinage', city: 'Bordeaux', rating: 4.6, about: "Paysagiste créative transformant jardins en havres de paix.", specialty: 'Paysagisme', image: '/placeholder.jpg' },
  { id: 5, name: 'Lucas Petit', category: 'Bâtiment', city: 'Lille', rating: 4.8, about: 'Bâtisseur généraliste pour toutes vos constructions.', specialty: 'Construction', image: '/placeholder.jpg' }
];

/**
 * GET /artisans - Get all artisans with optional filters
 * Query parameters: search, categorie
 * @returns {Promise<Array>} Array of filtered artisans
 */
router.get('/', (req, res) => {
  const { search, categorie } = req.query;
  let filtered = [...artisans];
  
  if (search) {
    filtered = filtered.filter(a =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.about.toLowerCase().includes(search.toLowerCase())
    );
  }
  
  if (categorie) {
    filtered = filtered.filter(a => a.category.toLowerCase() === categorie.toLowerCase());
  }
  
  return res.json(filtered);
});

/**
 * GET /artisans/:id - Get artisan by ID
 * @param {string} req.params.id - Artisan ID
 * @returns {Promise<Object>} The artisan object
 */
router.get('/:id', (req, res) => {
  const artisan = artisans.find(a => a.id === parseInt(req.params.id));
  
  if (!artisan) {
    return res.status(404).json({ error: 'Artisan not found' });
  }
  
  return res.json(artisan);
});

/**
 * POST /artisans - Create new artisan
 * @returns {Promise<Object>} The created artisan object
 */
router.post('/', (req, res) => {
  const newArtisan = {
    id: artisans.length + 1,
    name: req.body.name,
    category: req.body.category,
    city: req.body.city,
    rating: req.body.rating || 0,
    about: req.body.about,
    specialty: req.body.specialty,
    image: req.body.image
  };
  
  artisans.push(newArtisan);
  return res.status(201).json(newArtisan);
});

/**
 * PUT /artisans/:id - Update artisan
 * @returns {Promise<Object>} The updated artisan object
 */
router.put('/:id', (req, res) => {
  const artisanIndex = artisans.findIndex(a => a.id === parseInt(req.params.id));
  
  if (artisanIndex === -1) {
    return res.status(404).json({ error: 'Artisan not found' });
  }
  
  artisans[artisanIndex] = {
    ...artisans[artisanIndex],
    name: req.body.name,
    category: req.body.category,
    city: req.body.city,
    rating: req.body.rating,
    about: req.body.about,
    specialty: req.body.specialty,
    image: req.body.image
  };
  
  return res.json(artisans[artisanIndex]);
});

/**
 * DELETE /artisans/:id - Delete artisan
 * @returns {Promise<Object>} The deleted artisan object
 */
router.delete('/:id', (req, res) => {
  const artisanIndex = artisans.findIndex(a => a.id === parseInt(req.params.id));
  
  if (artisanIndex === -1) {
    return res.status(404).json({ error: 'Artisan not found' });
  }
  
  const deleted = artisans.splice(artisanIndex, 1);
  return res.json(deleted[0]);
});

module.exports = router;