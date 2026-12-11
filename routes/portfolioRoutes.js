const express = require('express');
const router = express.Router();
const PortfolioController = require('../controllers/PortfolioController');

router.get('/', PortfolioController.renderHome);
router.get('/api/state', PortfolioController.getPublicState);
router.post('/api/quotes', PortfolioController.submitQuote);

module.exports = router;
