/**
 * College Controller - Professional Edition
 * Normalized structure with proper population
 */

const College = require('../models/College');
const CollegeProgram = require('../models/CollegeProgram');
const Stream = require('../models/Stream');
const City = require('../models/City');
const State = require('../models/State');

/**
 * Get colleges with filters and population
 * GET /api/colleges?stream=engineering&city=pune&state=maharashtra
 */
exports.getColleges = async (req, res) => {
    try {
        const { stream, city, state, ownership, featured, search, page = 1, limit = 20 } = req.query;

        const query = {};

        // Only filter active for non-admin (admin sees all)
        if (req.baseUrl !== '/api/admin') {
            query['status.isActive'] = true;
        }

        // Text search on college name
        if (search && search.trim()) {
            query.name = { $regex: search.trim(), $options: 'i' };
        }

        // Stream filter
        if (stream && stream.trim()) {
            const streamDoc = await Stream.findOne({
                $or: [
                    { slug: stream.toLowerCase() },
                    { name: { $regex: stream.trim(), $options: 'i' } }
                ]
            });
            if (streamDoc) {
                query.streamId = streamDoc._id;
            }
        }

        // City filter
        if (city && city.trim()) {
            const cityDoc = await City.findOne({
                $or: [
                    { slug: city.toLowerCase() },
                    { name: { $regex: city.trim(), $options: 'i' } }
                ]
            });
            if (cityDoc) {
                query.cityId = cityDoc._id;
            }
        }

        // State filter
        if (state && state.trim()) {
            const stateDoc = await State.findOne({
                $or: [
                    { slug: state.toLowerCase() },
                    { name: { $regex: state.trim(), $options: 'i' } }
                ]
            });
            if (stateDoc) {
                query.stateId = stateDoc._id;
            }
        }

        // Ownership filter
        if (ownership && ownership.trim()) {
            query.ownership = ownership;
        }

        // Featured filter
        if (featured === 'true') {
            query['status.isFeatured'] = true;
        }

        const skip = (parseInt(page) - 1) * parseInt(limit);

        const [colleges, total] = await Promise.all([
            College.find(query)
                .populate('streamId', 'name slug icon')
                .populate('cityId', 'name slug')
                .populate('stateId', 'name slug code')
                .sort({ 'status.isFeatured': -1, 'rating.overall': -1 })
                .skip(skip)
                .limit(parseInt(limit))
                .select('-__v'),
            College.countDocuments(query)
        ]);

        const currentPage = parseInt(page);
        const totalPages = Math.ceil(total / parseInt(limit));

        res.json({
            success: true,
            count: colleges.length,
            total,
            page: currentPage,
            pages: totalPages,
            hasMore: currentPage < totalPages,
            data: colleges
        });

    } catch (error) {
        console.error('Error fetching colleges:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch colleges',
            error: error.message
        });
    }
};

/**
 * Get single college by slug with all details
 * GET /api/colleges/:slug
 */
exports.getCollegeBySlug = async (req, res) => {
    try {
        const { slug } = req.params;

        const college = await College.findOne({
            slug: slug.toLowerCase(),
            'status.isActive': true
        })
            .populate('streamId', 'name slug icon description')
            .populate('cityId', 'name slug')
            .populate('stateId', 'name slug code')
            .select('-__v');

        if (!college) {
            return res.status(404).json({
                success: false,
                message: 'College not found'
            });
        }

        // Get programs for this college
        const programs = await CollegeProgram.find({
            collegeId: college._id,
            isActive: true
        })
            .populate('courseId', 'name slug level duration')
            .populate('specializationIds', 'name shortName slug')
            .select('-__v');

        res.json({
            success: true,
            data: {
                ...college.toObject(),
                programs
            }
        });

    } catch (error) {
        console.error('Error fetching college:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch college',
            error: error.message
        });
    }
};

/**
 * Get college by ID (for admin)
 * GET /api/colleges/id/:id
 */
exports.getCollegeById = async (req, res) => {
    try {
        const { id } = req.params;

        const college = await College.findById(id)
            .populate('streamId')
            .populate('cityId')
            .populate('stateId');

        if (!college) {
            return res.status(404).json({
                success: false,
                message: 'College not found'
            });
        }

        // Get programs
        const programs = await CollegeProgram.find({ collegeId: college._id })
            .populate('courseId')
            .populate('specializationIds');

        res.json({
            success: true,
            data: {
                ...college.toObject(),
                programs
            }
        });

    } catch (error) {
        console.error('Error fetching college:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch college',
            error: error.message
        });
    }
};

/**
 * Create new college (admin only)
 * POST /api/colleges
 */
exports.createCollege = async (req, res) => {
    try {
        const collegeData = req.body;

        const college = await College.create(collegeData);

        res.status(201).json({
            success: true,
            data: college
        });

    } catch (error) {
        console.error('Error creating college:', error);
        res.status(400).json({
            success: false,
            message: 'Failed to create college',
            error: error.message
        });
    }
};

/**
 * Update college (admin only)
 * PUT /api/colleges/:id
 */
exports.updateCollege = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        const college = await College.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!college) {
            return res.status(404).json({
                success: false,
                message: 'College not found'
            });
        }

        res.json({
            success: true,
            data: college
        });

    } catch (error) {
        console.error('Error updating college:', error);
        res.status(400).json({
            success: false,
            message: 'Failed to update college',
            error: error.message
        });
    }
};

/**
 * Delete college (admin only)
 * DELETE /api/colleges/:id
 */
exports.deleteCollege = async (req, res) => {
    try {
        const { id } = req.params;

        // Soft delete
        const college = await College.findByIdAndUpdate(
            id,
            { 'status.isActive': false },
            { new: true }
        );

        if (!college) {
            return res.status(404).json({
                success: false,
                message: 'College not found'
            });
        }

        res.json({
            success: true,
            message: 'College deleted successfully'
        });

    } catch (error) {
        console.error('Error deleting college:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete college',
            error: error.message
        });
    }
};

module.exports = exports;
