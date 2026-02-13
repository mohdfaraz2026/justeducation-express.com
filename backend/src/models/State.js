const mongoose = require('mongoose');

const stateSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    code: {
        type: String,
        required: true,
        uppercase: true,
        maxLength: 3
        // e.g., 'MH', 'KA', 'DL'
    },
    country: {
        type: String,
        default: 'India'
    },
    meta: {
        totalCities: {
            type: Number,
            default: 0
        },
        totalColleges: {
            type: Number,
            default: 0
        }
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

// Indexes (slug index already created by unique: true)
stateSchema.index({ code: 1 });
stateSchema.index({ name: 'text' });

const State = mongoose.model('State', stateSchema);

module.exports = State;
