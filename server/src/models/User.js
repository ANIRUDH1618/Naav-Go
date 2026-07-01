const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    email: { 
        type: String, 
        required: true, 
        unique: true 
    },
    password: { 
        type: String, 
        required: true 
    },
    role: { 
        type: String, 
        enum: ['passenger', 'boatman'], 
        required: true 
    },
    refreshToken: { 
        type: String 
    },
    isOnline: { 
        type: Boolean, 
        default: false 
    },
    currentLocation: {
        type: { type: String, enum: ['Point'], default: 'Point' },
        coordinates: { type: [Number], default: [0, 0] } 
    },
    boatDetails: {
        registrationId: String,
        boatName: String,
        capacity: Number
    },
    stats: {
        earningsToday: { type: Number, default: 0 },
        ridesToday: { type: Number, default: 0 },
        rating: { type: Number, default: 5.0 },
        lifetimeRides: { type: Number, default: 0 }
    }
}, { timestamps: true });

userSchema.index({ currentLocation: '2dsphere' });

module.exports = mongoose.model('User', userSchema);