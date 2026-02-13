const mongoose = require('mongoose');

const specializationSchema = new mongoose.Schema({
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
    shortName: {
        type: String,
        trim: true
        // e.g., 'CSE', 'IT', 'ECE'
    },
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    },
    streamId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Stream',
        required: true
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

// Compound unique index
specializationSchema.index({ slug: 1, courseId: 1 }, { unique: true });
specializationSchema.index({ courseId: 1 });
specializationSchema.index({ streamId: 1 });
specializationSchema.index({ name: 'text' });

const Specialization = mongoose.model('Specialization', specializationSchema);

module.exports = Specialization;
