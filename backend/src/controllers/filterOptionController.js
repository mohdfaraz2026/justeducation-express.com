const FilterOption = require('../models/FilterOption');

// Get all options for a filter (Admin)
exports.getFilterOptions = async (req, res) => {
    try {
        const { filterId } = req.params;
        const options = await FilterOption.find({ filterId }).sort({ order: 1 });

        res.status(200).json({
            success: true,
            count: options.length,
            data: options
        });
    } catch (error) {
        console.error('Error fetching filter options:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch filter options',
            error: error.message
        });
    }
};

// Get single filter option (Admin)
exports.getFilterOption = async (req, res) => {
    try {
        const option = await FilterOption.findById(req.params.id);

        if (!option) {
            return res.status(404).json({
                success: false,
                message: 'Filter option not found'
            });
        }

        res.status(200).json({
            success: true,
            data: option
        });
    } catch (error) {
        console.error('Error fetching filter option:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch filter option',
            error: error.message
        });
    }
};

// Create filter option (Admin)
exports.createFilterOption = async (req, res) => {
    try {
        const { filterId } = req.params;
        const optionData = {
            ...req.body,
            filterId
        };

        const option = await FilterOption.create(optionData);

        res.status(201).json({
            success: true,
            message: 'Filter option created successfully',
            data: option
        });
    } catch (error) {
        console.error('Error creating filter option:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create filter option',
            error: error.message
        });
    }
};

// Bulk create filter options (Admin)
exports.bulkCreateFilterOptions = async (req, res) => {
    try {
        const { filterId } = req.params;
        const { options } = req.body;

        if (!Array.isArray(options) || options.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Options array is required and must not be empty'
            });
        }

        // Add filterId to each option
        const optionsWithFilterId = options.map(opt => ({
            ...opt,
            filterId
        }));

        const createdOptions = await FilterOption.insertMany(optionsWithFilterId);

        res.status(201).json({
            success: true,
            message: `${createdOptions.length} filter options created successfully`,
            data: createdOptions
        });
    } catch (error) {
        console.error('Error bulk creating filter options:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to bulk create filter options',
            error: error.message
        });
    }
};

// Update filter option (Admin)
exports.updateFilterOption = async (req, res) => {
    try {
        const option = await FilterOption.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!option) {
            return res.status(404).json({
                success: false,
                message: 'Filter option not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Filter option updated successfully',
            data: option
        });
    } catch (error) {
        console.error('Error updating filter option:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update filter option',
            error: error.message
        });
    }
};

// Delete filter option (Admin)
exports.deleteFilterOption = async (req, res) => {
    try {
        const option = await FilterOption.findByIdAndDelete(req.params.id);

        if (!option) {
            return res.status(404).json({
                success: false,
                message: 'Filter option not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Filter option deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting filter option:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete filter option',
            error: error.message
        });
    }
};

// Update multiple option orders (Admin)
exports.reorderFilterOptions = async (req, res) => {
    try {
        const { orders } = req.body; // Array of { id, order }

        if (!Array.isArray(orders)) {
            return res.status(400).json({
                success: false,
                message: 'Orders array is required'
            });
        }

        // Update each option's order
        const updatePromises = orders.map(({ id, order }) =>
            FilterOption.findByIdAndUpdate(id, { order }, { new: true })
        );

        await Promise.all(updatePromises);

        res.status(200).json({
            success: true,
            message: 'Filter options reordered successfully'
        });
    } catch (error) {
        console.error('Error reordering filter options:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to reorder filter options',
            error: error.message
        });
    }
};
