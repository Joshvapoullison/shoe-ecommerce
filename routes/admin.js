const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const { protect, isAdmin } = require('../middleware/auth');

// All routes below require: valid JWT (protect) + admin role (isAdmin)
router.use(protect, isAdmin);

// ─────────────────────────────────────────────
// @route   GET /api/admin/stats
// @desc    Get overview counts
// ─────────────────────────────────────────────
router.get('/stats', async (req, res) => {
    try {
        const [userCount, productCount, orderCount, orders] = await Promise.all([
            User.countDocuments(),
            Product.countDocuments(),
            Order.countDocuments(),
            Order.find({})
        ]);
        const revenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
        res.json({ success: true, stats: { userCount, productCount, orderCount, revenue } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ─────────────────────────────────────────────
// USER MANAGEMENT
// ─────────────────────────────────────────────

// @route   GET /api/admin/users
router.get('/users', async (req, res) => {
    try {
        const users = await User.find({}).select('-password').sort({ createdAt: -1 });
        res.json({ success: true, count: users.length, users });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route   DELETE /api/admin/users/:id
router.delete('/users/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        if (user.role === 'admin') {
            return res.status(400).json({ message: 'Cannot delete an admin account' });
        }
        await User.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'User deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ─────────────────────────────────────────────
// PRODUCT MANAGEMENT
// ─────────────────────────────────────────────

// @route   GET /api/admin/products
router.get('/products', async (req, res) => {
    try {
        const products = await Product.find({}).sort({ createdAt: -1 });
        res.json({ success: true, count: products.length, products });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route   POST /api/admin/products
router.post('/products', async (req, res) => {
    try {
        const { name, brand, price, originalPrice, image, category, gender, sizes, description, features, inStock, featured } = req.body;
        if (!name || !brand || !price || !image) {
            return res.status(400).json({ message: 'Name, brand, price, and image are required' });
        }
        const product = await Product.create({
            name, brand, price,
            originalPrice: originalPrice || null,
            image,
            images: [image],
            category: category || 'Casual',
            gender: gender || 'Unisex',
            sizes: sizes || [7, 8, 9, 10, 11],
            description: description || '',
            features: features || [],
            inStock: inStock !== undefined ? inStock : true,
            featured: featured || false
        });
        res.status(201).json({ success: true, product });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route   PUT /api/admin/products/:id
router.put('/products/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            { ...req.body },
            { new: true, runValidators: true }
        );
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json({ success: true, product });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route   DELETE /api/admin/products/:id
router.delete('/products/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json({ success: true, message: 'Product deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ─────────────────────────────────────────────
// ORDER MANAGEMENT
// ─────────────────────────────────────────────

// @route   GET /api/admin/orders
router.get('/orders', async (req, res) => {
    try {
        const orders = await Order.find({})
            .populate('user', 'name email')
            .sort({ createdAt: -1 });
        res.json({ success: true, count: orders.length, orders });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route   PUT /api/admin/orders/:id/status
router.put('/orders/:id/status', async (req, res) => {
    try {
        const { status } = req.body;
        const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ message: 'Invalid status value' });
        }
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        if (!order) return res.status(404).json({ message: 'Order not found' });
        res.json({ success: true, order });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
