/**
 * City Controller - API endpoints for normalized City model
 */

const City = require('../models/City');
const State = require('../models/State');

/**
 * Get all cities with optional state filter
 * GET /api/cities?state=maharashtra
 */
exports.getCities = async (req, res) => {
    try {
        const { state, popular } = req.query;
        const query = { isActive: true };

        // Filter by state slug if provided
        if (state) {
            const stateDoc = await State.findOne({ slug: state.toLowerCase() });
            if (stateDoc) {
                query.stateId = stateDoc._id;
            }
        }

        // Filter by popularity if specified
        if (popular === 'true') {
            query['meta.popular'] = true;
        }

        const cities = await City.find(query)
            .populate('stateId', 'name code slug')
            .sort({ name: 1 })
            .select('-__v');

        res.json({
            success: true,
            count: cities.length,
            data: cities
        });

    } catch (error) {
        console.error('Error fetching cities:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch cities',
            error: error.message
        });
    }
};

/**
 * Get single city by slug
 * GET /api/cities/:slug
 */
exports.getCityBySlug = async (req, res) => {
    try {
        const { slug } = req.params;

        const city = await City.findOne({ slug: slug.toLowerCase(), isActive: true })
            .populate('stateId', 'name code slug');

        if (!city) {
            return res.status(404).json({
                success: false,
                message: 'City not found'
            });
        }

        res.json({
            success: true,
            data: city
        });

    } catch (error) {
        console.error('Error fetching city:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch city',
            error: error.message
        });
    }
};

/**
 * Get cities with college counts for a specific stream
 * GET /api/cities/with-colleges?stream=engineering
 */
exports.getCitiesWithColleges = async (req, res) => {
    try {
        const { stream } = req.query;
        const College = require('../models/College');
        const Stream = require('../models/Stream');

        // Get stream ID if filter specified
        let streamFilter = {};
        if (stream) {
            const streamDoc = await Stream.findOne({ slug: stream.toLowerCase() });
            if (streamDoc) {
                streamFilter = { stream: streamDoc._id };
            }
        }

        // Aggregate cities with college counts
        const citiesWithCounts = await College.aggregate([
            { $match: { isActive: true, ...streamFilter } },
            {
                $group: {
                    _id: '$location.city',
                    state: { $first: '$location.state' },
                    count: { $sum: 1 }
                }
            },
            { $sort: { count: -1, _id: 1 } }
        ]);

        res.json({
            success: true,
            count: citiesWithCounts.length,
            data: citiesWithCounts
        });

    } catch (error) {
        console.error('Error fetching cities with colleges:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch cities with college counts',
            error: error.message
        });
    }
};

module.exports = exports;
