const mongoose = require('mongoose');

const collegeSchema = new mongoose.Schema({
    // Basic Information
    name: {
        type: String,
        required: [true, 'College name is required'],
        trim: true,
        index: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    // References (Normalized)
    streamId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Stream',
        required: true,
        index: true
    },
    cityId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'City',
        required: true,
        index: true
    },
    stateId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'State',
        required: true,
        index: true
    },

    // Basic Details
    establishmentYear: {
        type: Number,
        min: 1800,
        max: new Date().getFullYear()
    },
    ownership: {
        type: String,
        enum: ['Government', 'Private', 'Autonomous', 'Semi-Government'],
        required: true,
        index: true
    },

    // Contact
    contact: {
        phone: String,
        email: {
            type: String,
            lowercase: true,
            trim: true
        },
        website: String,
        address: String
    },

    // Media
    media: {
        logo: String,
        coverImage: String,
        gallery: [String]
    },

    // Ratings & Stats
    rating: {
        overall: {
            type: Number,
            min: 0,
            max: 5,
            default: 0
        },
        totalReviews: {
            type: Number,
            default: 0
        }
    },

    // Description
    description: {
        type: String,
        maxlength: 2000
    },

    // Status
    status: {
        isActive: {
            type: Boolean,
            default: true
        },
        isFeatured: {
            type: Boolean,
            default: false
        },
        isVerified: {
            type: Boolean,
            default: false
        }
    },

    // SEO
    seo: {
        title: String,
        description: String,
        keywords: [String]
    }
}, {
    timestamps: true
});

// Indexes for common queries
collegeSchema.index({ streamId: 1, cityId: 1 });
collegeSchema.index({ stateId: 1, streamId: 1 });
collegeSchema.index({ 'rating.overall': -1 });
collegeSchema.index({ 'status.isActive': 1, 'status.isFeatured': -1 });
collegeSchema.index({ name: 'text', description: 'text' });

// Virtual for programs (reverse populate)
collegeSchema.virtual('programs', {
    ref: 'CollegeProgram',
    localField: '_id',
    foreignField: 'collegeId'
});

collegeSchema.set('toJSON', { virtuals: true });
collegeSchema.set('toObject', { virtuals: true });

const College = mongoose.model('College', collegeSchema);

module.exports = College;
