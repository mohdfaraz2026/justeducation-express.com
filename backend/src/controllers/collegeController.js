const College = require('../models/College');

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const buildStreamMatchRegex = (stream) => {
    const cleaned = String(stream || '').trim();
    if (!cleaned) return null;

    const tokens = cleaned
        .split(/[-\s]+/)
        .map(t => t.trim())
        .filter(Boolean)
        .map(escapeRegExp);

    if (tokens.length === 0) return null;
    return new RegExp(`^${tokens.join('[-\\s]+')}$`, 'i');
};

// @desc    Get all colleges with filters
// @route   GET /api/colleges
// @access  Public
exports.getAllColleges = async (req, res) => {
    try {
        const {
            stream,
            city,
            state,
            ownership,
            minFees,
            maxFees,
            minRating,
            specialization,
            sortBy = 'rating',
            order = 'desc',
            page = 1,
            limit = 20
        } = req.query;

        // Build filter object
        const filter = { isActive: true };

        if (stream) {
            const streamRegex = buildStreamMatchRegex(stream);
            if (streamRegex) filter.stream = streamRegex;
        }
        if (city) filter['location.city'] = new RegExp(city, 'i');
        if (state) filter['location.state'] = new RegExp(state, 'i');
        if (ownership) filter.ownership = ownership;
        if (minRating) filter.rating = { $gte: parseFloat(minRating) };
        if (specialization) filter.specializations = { $in: [specialization] };

        // Fees filter
        if (minFees || maxFees) {
            filter.$or = [
                { 'fees.min': { $gte: parseInt(minFees) || 0, $lte: parseInt(maxFees) || Infinity } },
                { 'fees.max': { $gte: parseInt(minFees) || 0, $lte: parseInt(maxFees) || Infinity } }
            ];
        }

        // Sort options
        const sortOptions = {};
        sortOptions[sortBy] = order === 'asc' ? 1 : -1;

        // Pagination
        const skip = (parseInt(page) - 1) * parseInt(limit);

        // Execute query
        const colleges = await College.find(filter)
            .sort(sortOptions)
            .limit(parseInt(limit))
            .skip(skip);

        const total = await College.countDocuments(filter);

        res.status(200).json({
            success: true,
            count: colleges.length,
            total,
            page: parseInt(page),
            pages: Math.ceil(total / parseInt(limit)),
            data: colleges
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};

// @desc    Get single college by ID
// @route   GET /api/colleges/:id
// @access  Public
exports.getCollegeById = async (req, res) => {
    try {
        const college = await College.findByIdAndUpdate(
            req.params.id,
            { $inc: { clicks: 1 } },
            { new: true }
        );

        if (!college) {
            return res.status(404).json({
                success: false,
                message: 'College not found'
            });
        }

        res.status(200).json({
            success: true,
            data: college
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};

// @desc    Create new college (Admin only)
// @route   POST /api/admin/colleges
// @access  Private
exports.createCollege = async (req, res) => {
    try {
        const college = await College.create(req.body);

        res.status(201).json({
            success: true,
            message: 'College created successfully',
            data: college
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Failed to create college',
            error: error.message
        });
    }
};

// @desc    Get single college by ID (Admin only - no click increment)
// @route   GET /api/admin/colleges/:id
// @access  Private
exports.getCollegeByIdAdmin = async (req, res) => {
    try {
        const college = await College.findById(req.params.id);

        if (!college) {
            return res.status(404).json({
                success: false,
                message: 'College not found'
            });
        }

        res.status(200).json({
            success: true,
            data: college
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};

// @desc    Update college (Admin only)
// @route   PUT /api/admin/colleges/:id
// @access  Private
exports.updateCollege = async (req, res) => {
    try {
        // Validate required fields
        const { name, location, ownership, stream } = req.body;

        if (name && name.trim().length === 0) {
            return res.status(400).json({
                success: false,
                message: 'College name cannot be empty'
            });
        }

        const college = await College.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true,
                context: 'query'
            }
        );

        if (!college) {
            return res.status(404).json({
                success: false,
                message: 'College not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'College updated successfully',
            data: college
        });
    } catch (error) {
        // Handle validation errors
        if (error.name === 'ValidationError') {
            const errors = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors
            });
        }

        res.status(400).json({
            success: false,
            message: 'Failed to update college',
            error: error.message
        });
    }
};

// @desc    Delete college (Admin only)
// @route   DELETE /api/admin/colleges/:id
// @access  Private
exports.deleteCollege = async (req, res) => {
    try {
        const college = await College.findByIdAndDelete(req.params.id);

        if (!college) {
            return res.status(404).json({
                success: false,
                message: 'College not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'College deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete college',
            error: error.message
        });
    }
};

// @desc    Get all colleges (Admin only) with pagination
// @route   GET /api/admin/colleges
// @access  Private
exports.getAllCollegesAdmin = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 50,
            search = '',
            stream,
            city,
            state,
            ownership
        } = req.query;

        // Build filter object
        const filter = {};

        // Search by college name or city
        if (search) {
            filter.$or = [
                { name: new RegExp(search, 'i') },
                { 'location.city': new RegExp(search, 'i') }
            ];
        }

        // Additional filters
        if (stream) filter.stream = new RegExp(stream, 'i');
        if (city) filter['location.city'] = new RegExp(city, 'i');
        if (state) filter['location.state'] = new RegExp(state, 'i');
        if (ownership) filter.ownership = ownership;

        // Pagination
        const skip = (parseInt(page) - 1) * parseInt(limit);

        // Execute query with field selection (only essential fields)
        const colleges = await College.find(filter)
            .select('name logo location.city location.state ownership coursesOffered programs rating createdAt')
            .sort({ createdAt: -1 })
            .limit(parseInt(limit))
            .skip(skip)
            .lean(); // Use lean() for better performance

        const total = await College.countDocuments(filter);

        res.status(200).json({
            success: true,
            count: colleges.length,
            total,
            page: parseInt(page),
            pages: Math.ceil(total / parseInt(limit)),
            hasMore: skip + colleges.length < total,
            data: colleges
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};

// @desc    Get filter options
// @route   GET /api/colleges/filters
// @access  Public
exports.getFilterOptions = async (req, res) => {
    try {
        const cities = await College.distinct('location.city', { isActive: true });
        const states = await College.distinct('location.state', { isActive: true });
        const specializations = await College.distinct('specializations', { isActive: true });
        const exams = await College.distinct('examsAccepted', { isActive: true });

        res.status(200).json({
            success: true,
            data: {
                cities: cities.sort(),
                states: states.sort(),
                specializations: specializations.sort(),
                exams: exams.sort()
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};
