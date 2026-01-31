const mongoose = require('mongoose');

const collegeSchema = new mongoose.Schema({
    // Basic Information
    name: {
        type: String,
        required: [true, 'College name is required'],
        trim: true
    },
    shortName: {
        type: String,
        trim: true
    },
    location: {
        city: {
            type: String,
            required: true,
            trim: true
        },
        state: {
            type: String,
            required: true,
            trim: true
        },
        address: {
            type: String,
            trim: true
        },
        mapLink: {
            type: String,
            trim: true
        }
    },
    established: {
        type: String
    },
    students: {
        type: String
    },
    stream: {
        type: String,
        required: true,
        ref: 'Stream'
    },
    ownership: {
        type: String,
        enum: ['Private', 'Government', 'Semi-Government'],
        required: true
    },
    rating: {
        type: Number,
        min: 0,
        max: 5,
        default: 0
    },
    description: {
        type: String
    },
    logo: {
        type: String,
        default: ''
    },
    heroBackground: {
        type: String,
        default: ''
    },

    // Contact Information
    contact: {
        phone: String,
        email: String,
        website: String
    },

    // Address Details
    address: {
        collegeAddress: String,
        officeAddress: String,
        officePhone: String,
        officeFax: String,
        officeEmail: String,
        officeWebsite: String
    },

    // Admission Details
    admissionProcess: [{
        type: String
    }],
    eligibility: [{
        type: String
    }],

    // Courses and Programs
    coursesOffered: {
        type: Number,
        default: 0
    },
    specializations: [{
        type: String,
        trim: true
    }],
    selectedSubStreams: [{
        type: String,
        trim: true
    }],
    examsAccepted: [{
        type: String,
        trim: true
    }],
    programs: [{
        name: String,
        duration: String,
        seats: Number,
        exams: [String],
        medianSalary: String,
        fees: {
            min: Number,
            max: Number
        },
        eligibility: String,
        rating: Number,
        category: String,
        categoryName: String,
        categoryDisplayName: String
    }],

    // Fees
    fees: {
        min: {
            type: Number,
            default: 0
        },
        max: {
            type: Number,
            default: 0
        }
    },

    // Placements
    placements: {
        medianSalary: {
            type: Number,
            default: 0
        },
        rating: {
            type: Number,
            min: 0,
            max: 5,
            default: 0
        }
    },

    // Facilities
    facilities: [{
        type: String
    }],

    // Quick Facts
    quickFacts: {
        type: {
            type: String
        },
        gender: String,
        programs: String,
        academicSession: String,
        medium: String,
        campusType: String,
        campusSize: String,
        studentTeacherRatio: String
    },

    // Languages
    languages: [{
        type: String
    }],

    // Food Details
    foodDetails: {
        vegetarian: Boolean,
        nonVegetarian: Boolean,
        description: String
    },

    // Rankings
    rankings: {
        worldRank: String,
        indiaRank: String,
        qsRank: String,
        timesRank: String,
        qsAsiaRank: String
    },

    // Study Options
    studyOptions: {
        online: Boolean,
        partTime: Boolean,
        fullTime: Boolean
    },

    // Features
    features: {
        featured: Boolean,
        scholarship: Boolean,
        approvedBy: String
    },

    // Analytics
    clicks: {
        type: Number,
        default: 0
    },

    // Media Gallery
    mediaGallery: [{
        type: {
            type: String,
            enum: ['image', 'video']
        },
        src: String, // URL or path to the media
        alt: String, // Alt text or caption
        thumbnail: String, // Thumbnail URL for videos
        isUploaded: {
            type: Boolean,
            default: false
        }, // Flag to distinguish uploaded vs external media
        filename: String, // Original filename for uploaded files
        category: String // logo, hero, or gallery
    }],

    // Hostel Information
    hostel: [{
        name: {
            type: String,
            required: true
        },
        type: {
            type: String,
            enum: ['Boys', 'Girls', 'Co-ed'],
            required: true
        },
        capacity: Number,
        fees: {
            min: Number,
            max: Number,
            per: {
                type: String,
                default: 'Year'
            }
        },
        facilities: [String],
        description: String,
        images: [String]
    }],

    // Legacy fields
    brochureUrl: {
        type: String,
        default: ''
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

// Indexes for faster queries
collegeSchema.index({ stream: 1, isActive: 1 });
collegeSchema.index({ 'location.city': 1 });
collegeSchema.index({ 'location.state': 1 });
collegeSchema.index({ ownership: 1 });
collegeSchema.index({ rating: -1 });

const College = mongoose.model('College', collegeSchema);

module.exports = College;
