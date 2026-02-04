const mongoose = require('mongoose');

const filterOptionSchema = new mongoose.Schema({
    // Reference to the filter configuration
    filterId: {
        type: String,
        required: true,
        ref: 'FilterConfig'
    },

    // The actual value stored in database
    value: {
        type: String,
        required: true,
        trim: true
    },

    // Display label shown to users
    label: {
        type: String,
        required: true,
        trim: true
    },

    // For nested options, reference to parent option value
    parentValue: {
        type: String,
        default: null
    },

    // Display order within the filter
    order: {
        type: Number,
        default: 0
    },

    // Whether this option is active
    isActive: {
        type: Boolean,
        default: true
    },

    // Additional metadata for the option
    metadata: {
        // For range options
        min: Number,
        max: Number,

        // For hierarchical options
        level: Number,

        // Icon or color for visual representation
        icon: String,
        color: String,

        // Description or help text
        description: String,

        // Count of items (e.g., number of colleges)
        count: {
            type: Number,
            default: 0
        }
    }
}, {
    timestamps: true
});

// Compound index for efficient querying
filterOptionSchema.index({ filterId: 1, isActive: 1, order: 1 });
filterOptionSchema.index({ filterId: 1, parentValue: 1 });
filterOptionSchema.index({ value: 1 });

const FilterOption = mongoose.model('FilterOption', filterOptionSchema);

module.exports = FilterOption;
