const FilterConfig = require('../models/FilterConfig');
const FilterOption = require('../models/FilterOption');

// Get all filter configurations (Admin)
exports.getAllFilterConfigs = async (req, res) => {
    try {
        const filters = await FilterConfig.find().sort({ order: 1 });

        res.status(200).json({
            success: true,
            count: filters.length,
            data: filters
        });
    } catch (error) {
        console.error('Error fetching filter configs:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch filter configurations',
            error: error.message
        });
    }
};

// Get single filter configuration (Admin or Public)
// Route: /api/filters/config/:filterId
exports.getFilterConfig = async (req, res) => {
    try {
        const { filterId } = req.params;
        const filter = await FilterConfig.findOne({ filterId });

        if (!filter) {
            return res.status(404).json({
                success: false,
                message: 'Filter configuration not found'
            });
        }

        res.status(200).json({
            success: true,
            data: filter
        });
    } catch (error) {
        console.error('Error fetching filter config:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch filter configuration',
            error: error.message
        });
    }
};

// Create filter configuration (Admin)
exports.createFilterConfig = async (req, res) => {
    try {
        const filter = await FilterConfig.create(req.body);

        res.status(201).json({
            success: true,
            message: 'Filter configuration created successfully',
            data: filter
        });
    } catch (error) {
        console.error('Error creating filter config:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create filter configuration',
            error: error.message
        });
    }
};

// Update filter configuration (Admin)
exports.updateFilterConfig = async (req, res) => {
    try {
        const filter = await FilterConfig.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!filter) {
            return res.status(404).json({
                success: false,
                message: 'Filter configuration not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Filter configuration updated successfully',
            data: filter
        });
    } catch (error) {
        console.error('Error updating filter config:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update filter configuration',
            error: error.message
        });
    }
};

// Delete filter configuration (Admin)
exports.deleteFilterConfig = async (req, res) => {
    try {
        const filter = await FilterConfig.findByIdAndDelete(req.params.id);

        if (!filter) {
            return res.status(404).json({
                success: false,
                message: 'Filter configuration not found'
            });
        }

        // Also delete all associated options
        await FilterOption.deleteMany({ filterId: filter.filterId });

        res.status(200).json({
            success: true,
            message: 'Filter configuration and associated options deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting filter config:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete filter configuration',
            error: error.message
        });
    }
};

// Toggle filter active status (Admin)
exports.toggleFilterStatus = async (req, res) => {
    try {
        const filter = await FilterConfig.findById(req.params.id);

        if (!filter) {
            return res.status(404).json({
                success: false,
                message: 'Filter configuration not found'
            });
        }

        filter.isActive = !filter.isActive;
        await filter.save();

        res.status(200).json({
            success: true,
            message: `Filter ${filter.isActive ? 'enabled' : 'disabled'} successfully`,
            data: filter
        });
    } catch (error) {
        console.error('Error toggling filter status:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to toggle filter status',
            error: error.message
        });
    }
};

// Get all active filters with options (Public - for frontend)
exports.getActiveFilters = async (req, res) => {
    try {
        const College = require('../models/College');

        const filters = await FilterConfig.find({ isActive: true }).sort({ order: 1 });

        // Get all active colleges for counting
        const colleges = await College.find({ isActive: true }).lean();

        // Fetch options for each filter
        const filtersWithOptions = await Promise.all(
            filters.map(async (filter) => {
                const options = await FilterOption.find({
                    filterId: filter.filterId,
                    isActive: true
                }).sort({ order: 1 });

                // Add counts to each option
                const optionsWithCounts = options.map(option => {
                    let count = 0;

                    if (filter.collegeField) {
                        count = colleges.filter(college => {
                            const fieldValue = getNestedValue(college, filter.collegeField);

                            if (Array.isArray(fieldValue)) {
                                // For array fields, check if option value is in array
                                return fieldValue.includes(option.value);
                            } else {
                                // For string fields, check exact match
                                return fieldValue === option.value;
                            }
                        }).length;
                    }

                    return {
                        ...option.toObject(),
                        label: count > 0 ? `${option.label} (${count})` : option.label,
                        count // Also include raw count
                    };
                });

                return {
                    ...filter.toObject(),
                    options: optionsWithCounts
                };
            })
        );

        res.status(200).json({
            success: true,
            count: filtersWithOptions.length,
            data: filtersWithOptions
        });
    } catch (error) {
        console.error('Error fetching active filters:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch active filters',
            error: error.message
        });
    }
};

// Helper function to get nested object values (e.g., 'location.city')
function getNestedValue(obj, path) {
    return path.split('.').reduce((current, key) => current?.[key], obj);
}
