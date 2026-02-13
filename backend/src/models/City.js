const mongoose = require('mongoose');

const citySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    slug: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    stateId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'State',
        required: true
    },
    coordinates: {
        lat: {
            type: Number,
            min: -90,
            max: 90
        },
        lng: {
            type: Number,
            min: -180,
            max: 180
        }
    },
    meta: {
        totalColleges: {
            type: Number,
            default: 0
        },
        popular: {
            type: Boolean,
            default: false
        }
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

// Compound unique index (name + state combination must be unique)
citySchema.index({ name: 1, stateId: 1 }, { unique: true });
citySchema.index({ slug: 1 });
citySchema.index({ stateId: 1 });
citySchema.index({ name: 'text' });

const City = mongoose.model('City', citySchema);

module.exports = City;
