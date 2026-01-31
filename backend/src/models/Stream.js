const mongoose = require('mongoose');

const streamSchema = new mongoose.Schema({
    id: {
        type: String,
        required: [true, 'Stream ID is required'],
        unique: true,
        trim: true,
        lowercase: true
    },
    name: {
        type: String,
        required: [true, 'Stream name is required'],
        trim: true
    },
    totalColleges: {
        type: Number,
        required: [true, 'Total colleges count is required'],
        min: [0, 'Total colleges cannot be negative'],
        default: 0
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
        trim: true
    },
    color: {
        type: String,
        default: 'from-blue-600 to-cyan-600',
        trim: true
    },
    image: {
        type: String,
        required: [true, 'Image URL is required'],
        trim: true
    },
    icon: {
        type: String,
        default: '🎓'
    },
    subStreams: [{
        name: {
            type: String,
            required: true,
            trim: true
        },
        code: {
            type: String,
            trim: true
        },
        duration: {
            type: String,
            trim: true
        },
        description: {
            type: String
        }
    }],
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

// Virtual for URL-friendly ID
streamSchema.virtual('slug').get(function () {
    return this.id;
});

// Ensure virtuals are included in JSON
streamSchema.set('toJSON', { virtuals: true });
streamSchema.set('toObject', { virtuals: true });

const Stream = mongoose.model('Stream', streamSchema);

module.exports = Stream;
