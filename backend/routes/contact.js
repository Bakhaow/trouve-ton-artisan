/**
 * Contact API Routes
 * @module routes/contact
 * @requires express
 */

const express = require('express');
const router = express.Router();

/**
 * Sample contact submissions array.
 * @type {Array<Object>}
 */
const contactSubmissions = [];

/**
 * GET /contact - Get all contact submissions
 * @returns {Promise<Array>} Array of all contact submissions
 */
router.get('/', (req, res) => {
  return res.json(contactSubmissions);
});

/**
 * GET /contact/:id - Get single contact submission
 * @param {string} req.params.id - Submission ID
 * @returns {Promise<Object>} The contact submission object
 */
router.get('/:id', (req, res) => {
  const submission = contactSubmissions.find(s => s.id === parseInt(req.params.id));
  
  if (!submission) {
    return res.status(404).json({ error: 'Submission not found' });
  }
  
  return res.json(submission);
});

/**
 * POST /contact - Create new contact submission
 * @returns {Promise<Object>} The created contact submission object
 */
router.post('/', (req, res) => {
  const newSubmission = {
    id: contactSubmissions.length + 1,
    name: req.body.name,
    email: req.body.email,
    message: req.body.message
  };
  
  contactSubmissions.push(newSubmission);
  return res.status(201).json(newSubmission);
});

module.exports = router;