const express = require('express');
const router = express.Router();
const biController = require('../controllers/biController');


router.get('/co/suppliers', biController.getSupplierAnalysis)
router.get('/co/customers/:id/history', biController.getCustomerPurchaseHistory)
router.get('/co/products/category/:category', biController.getTopProductsByCategory)
router.get('/co/categories', biController.getCategories)

module.exports = router;

