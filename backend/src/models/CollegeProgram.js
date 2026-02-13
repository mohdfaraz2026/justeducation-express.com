const mongoose = require('mongoose');

const collegeProgramSchema = new mongoose.Schema({
    collegeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'College',
        required: true
    },
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    },
    specializationIds: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Specialization'
    }],
    fees: {
        annual: Number,
        total: Number,
        currency: {
            type: String,
            default: 'INR'
        }
    },
    admission: {
        totalSeats: Number,
        reservedSeats: {
            general: Number,
            obc: Number,
            sc: Number,
            st: Number,
            ews: Number
        },
        entranceExams: [String],
        eligibility: String
    },
    duration: String,
    medianSalary: Number,
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

// Compound unique index - one program entry per college-course combo
collegeProgramSchema.index({ collegeId: 1, courseId: 1 }, { unique: true });
collegeProgramSchema.index({ courseId: 1 });
collegeProgramSchema.index({ specializationIds: 1 });
collegeProgramSchema.index({ collegeId: 1, specializationIds: 1 });

const CollegeProgram = mongoose.model('CollegeProgram', collegeProgramSchema);

module.exports = CollegeProgram;
