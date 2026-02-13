const mongoose = require('mongoose');

const streamSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Stream name is required'],
        unique: true,
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    icon: {
        type: String,
        default: '🎓'
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    color: {
        type: String,
        default: 'from-blue-600 to-cyan-600'
    },
    totalColleges: {
        type: Number,
        default: 0
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

// Indexes (slug index already created by unique: true)
streamSchema.index({ name: 'text' });
streamSchema.index({ isActive: 1 });

const Stream = mongoose.model('Stream', streamSchema);

module.exports = Stream;
