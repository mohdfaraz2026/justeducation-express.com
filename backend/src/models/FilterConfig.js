const mongoose = require('mongoose');

const filterConfigSchema = new mongoose.Schema({
    // Unique identifier for the filter (e.g., 'location', 'fees', 'rating')
    filterId: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },

    // Display information
    name: {
        type: String,
        required: true,
        trim: true
    },

    displayName: {
        type: String,
        required: true,
        trim: true
    },

    // Filter type determines how it's rendered on frontend
    type: {
        type: String,
        enum: ['text', 'select', 'multi-select', 'range', 'nested', 'radio', 'checkbox'],
        required: true
    },

    // Parent filter ID for nested filters (e.g., 'city' parent is 'location')
    parentId: {
        type: String,
        default: null
    },

    // Display order (lower numbers appear first)
    order: {
        type: Number,
        default: 0
    },

    // Whether the filter is active/visible on frontend
    isActive: {
        type: Boolean,
        default: true
    },

    // Additional configuration specific to filter type
    config: {
        // For range filters
        min: Number,
        max: Number,
        step: Number,
        prefix: String, // e.g., '₹' for fees
        suffix: String, // e.g., 'LPA' for salary

        // For text filters
        placeholder: String,
        searchable: Boolean,

        // For nested filters
        maxDepth: Number,
        allowMultiple: Boolean,

        // For all filters
        description: String,
        helpText: String
    },

    // Whether to show search input for this filter
    showSearch: {
        type: Boolean,
        default: false
    },

    // Mapping to college model field
    collegeField: {
        type: String,
        required: true
    },

    // Query operator for MongoDB (e.g., '$gte', '$lte', '$in', '$regex')
    queryOperator: {
        type: String,
        default: '$eq'
    }
}, {
    timestamps: true
});

// Indexes for faster queries
filterConfigSchema.index({ order: 1, isActive: 1 });
filterConfigSchema.index({ filterId: 1 });
filterConfigSchema.index({ parentId: 1 });

const FilterConfig = mongoose.model('FilterConfig', filterConfigSchema);

module.exports = FilterConfig;
