const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: true 
    },
    description: { 
        type: String 
    },
    price: { 
        type: Number, 
        required: true 
    },
    duration: { 
        type: String, 
        required: true // Example: '45 mins'
    },
    image: { 
        type: String, 
        required: true // Image URL
    },
    rating: { 
        type: Number, 
        default: 0.0 
    },
    reviewsCount: { 
        type: Number, 
        default: 0 
    },
    isActive: { 
        type: Boolean, 
        default: true 
    }
}, { timestamps: true });

module.exports = mongoose.model('Experience', experienceSchema);