const mongoose = require('mongoose');

const rideSchema = new mongoose.Schema({
    passenger: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    assignedBoatman: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    
    status: { 
        type: String, 
        enum: ['searching', 'pending_acceptance', 'accepted', 'in_progress', 'completed', 'cancelled'],
        default: 'searching' 
    },
    
    pickupLocation: {
        name: String,
        coordinates: { type: [Number] }
    },
    rideType: String,
    fare: Number,
    passengersCount: Number,

    // Queue of nearest boatmen to ping sequentially every 15 seconds
    requestQueue: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    currentPingIndex: { type: Number, default: 0 },
    requestExpiresAt: { type: Date } // Tracks the 15-second window
}, { timestamps: true });

module.exports = mongoose.model('Ride', rideSchema);