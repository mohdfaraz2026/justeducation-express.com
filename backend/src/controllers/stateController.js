/**
 * State Controller - API endpoints for normalized State model
 */

const State = require('../models/State');

/**
 * Get all states
 * GET /api/states
 */
exports.getStates = async (req, res) => {
    try {
        const states = await State.find({ isActive: true })
            .sort({ name: 1 })
            .select('-__v');

        res.json({
            success: true,
            count: states.length,
            data: states
        });

    } catch (error) {
        console.error('Error fetching states:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch states',
            error: error.message
        });
    }
};

/**
 * Get single state by slug
 * GET /api/states/:slug
 */
exports.getStateBySlug = async (req, res) => {
    try {
        const { slug } = req.params;

        const state = await State.findOne({ slug: slug.toLowerCase(), isActive: true });

        if (!state) {
            return res.status(404).json({
                success: false,
                message: 'State not found'
            });
        }

        res.json({
            success: true,
            data: state
        });

    } catch (error) {
        console.error('Error fetching state:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch state',
            error: error.message
        });
    }
};

module.exports = exports;
