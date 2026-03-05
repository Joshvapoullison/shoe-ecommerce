const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// @route   GET /api/products
// @desc    Get all products with optional filtering
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { brand, category, gender, featured, search, limit } = req.query;
        const filter = {};

        if (brand) filter.brand = brand;
        if (category) filter.category = category;
        if (gender) filter.gender = gender;
        if (featured === 'true') filter.featured = true;
        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: 'i' } },
                { brand: { $regex: search, $options: 'i' } },
                { category: { $regex: search, $options: 'i' } }
            ];
        }

        let query = Product.find(filter).sort({ createdAt: -1 });
        if (limit) query = query.limit(parseInt(limit));

        const products = await query;
        res.json({ success: true, count: products.length, products });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/products/:id
// @desc    Get single product
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json({ success: true, product });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
