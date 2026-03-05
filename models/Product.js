const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    brand: {
        type: String,
        required: true,
        enum: ['Nike', 'Adidas', 'Puma', 'Reebok']
    },
    price: {
        type: Number,
        required: true
    },
    originalPrice: {
        type: Number,
        default: null
    },
    image: {
        type: String,
        required: true
    },
    images: [String],
    category: {
        type: String,
        enum: ['Running', 'Basketball', 'Casual', 'Training', 'Lifestyle', 'Sports'],
        default: 'Casual'
    },
    gender: {
        type: String,
        enum: ['Men', 'Women', 'Unisex', 'Kids'],
        default: 'Unisex'
    },
    sizes: {
        type: [Number],
        default: [6, 7, 8, 9, 10, 11, 12]
    },
    rating: {
        type: Number,
        default: 4.0,
        min: 0,
        max: 5
    },
    numReviews: {
        type: Number,
        default: 0
    },
    description: {
        type: String,
        default: ''
    },
    features: [String],
    inStock: {
        type: Boolean,
        default: true
    },
    featured: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
