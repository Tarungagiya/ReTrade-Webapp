const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    product_name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    seller_name: {
        type: String,
        required: true

    },
    mobile: {
        type: String,
        required: true

    },
    location: {
        type: String,
        required: true

    },
    description: {
        type: String,
        required: true

    },
    image: {
        type: String

    },
    category: {
        type: String,
        required: true

    },
    userId: {
        type: String,
        required: true
    },
    created_at: {
        type: Date,
        default: Date.now

    },
    expires_at: {
        type: Date,
        default: () => Date.now() + 7 * 24 * 60 * 60 * 1000,

    },
}, {
    collection: 'items'
});

module.exports = mongoose.model('Item', itemSchema);
