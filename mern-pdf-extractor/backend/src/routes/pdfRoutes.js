const express = require('express');
const PdfController = require('../controllers/pdfController');

const router = express.Router();
const pdfController = new PdfController();

function setRoutes(app) {
    router.post('/extract-text', pdfController.extractText.bind(pdfController));
    app.use('/api/pdf', router);
}

module.exports = setRoutes;