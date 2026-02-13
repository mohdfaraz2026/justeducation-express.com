const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    fullName: {
        type: String,
        trim: true
        // e.g., "Bachelor of Engineering / Bachelor of Technology"
    },
    streamId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Stream',
        required: true
    },
    duration: {
        years: Number,
        months: Number
    },
    level: {
        type: String,
        enum: ['undergraduate', 'postgraduate', 'diploma', 'certificate', 'doctorate'],
        required: true
    },
    eligibility: {
        qualification: String,
        subjects: [String],
        minPercentage: Number,
        entranceExams: [String]
    },
    feesRange: {
        minAnnual: Number,
        maxAnnual: Number,
        currency: {
            type: String,
            default: 'INR'
        }
    },
    description: String,
    careerOptions: [String],
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

// Indexes (slug index already created by unique: true)
courseSchema.index({ streamId: 1 });
courseSchema.index({ level: 1 });
courseSchema.index({ name: 'text' });

const Course = mongoose.model('Course', courseSchema);

module.exports = Course;
