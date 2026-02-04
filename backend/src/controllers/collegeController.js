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

// @desc    Get all colleges with dynamic filters
// @route   GET /api/colleges
// @access  Public
exports.getAllColleges = async (req, res) => {
    try {
        const {
            sortBy = 'rating',
            order = 'desc',
            page = 1,
            limit = 20,
            ...queryFilters // All other parameters are treated as filters
        } = req.query;

        // Build filter object
        const filter = { isActive: true };

        // Process each query parameter as a filter
        for (const [key, value] of Object.entries(queryFilters)) {
            if (!value) continue; // Skip empty values

            // Handle special cases
            switch (key) {
                case 'stream':
                    // Stream uses regex for flexible matching
                    const streamRegex = buildStreamMatchRegex(value);
                    if (streamRegex) filter.stream = streamRegex;
                    break;

                case 'city':
                    filter['location.city'] = new RegExp(value, 'i');
                    break;

                case 'state':
                    filter['location.state'] = new RegExp(value, 'i');
                    break;

                case 'region':
                    filter['location.region'] = new RegExp(value, 'i');
                    break;

                case 'minFees':
                case 'maxFees':
                    // Handle fees range (processed together)
                    if (!filter['$or']) {
                        const minVal = parseInt(queryFilters.minFees) || 0;
                        const maxVal = parseInt(queryFilters.maxFees) || Infinity;
                        filter.$or = [
                            { 'fees.min': { $gte: minVal, $lte: maxVal } },
                            { 'fees.max': { $gte: minVal, $lte: maxVal } }
                        ];
                    }
                    break;

                case 'minRating':
                    filter.rating = { $gte: parseFloat(value) };
                    break;

                case 'minPackage':
                case 'maxPackage':
                    // Handle average package range
                    if (!filter['placementDetails.averagePackage.min']) {
                        const minPkg = parseInt(queryFilters.minPackage) || 0;
                        const maxPkg = parseInt(queryFilters.maxPackage) || Infinity;
                        filter['placementDetails.averagePackage.min'] = { $gte: minPkg };
                        if (maxPkg !== Infinity) {
                            filter['placementDetails.averagePackage.max'] = { $lte: maxPkg };
                        }
                    }
                    break;

                case 'courseLevel':
                case 'modeOfStudy':
                case 'programType':
                case 'courseDuration':
                case 'approvalAgencies':
                    // Array filters - check if value is in array
                    filter[key] = { $in: Array.isArray(value) ? value : [value] };
                    break;

                case 'specialization':
                case 'specializations':
                    filter.specializations = { $in: Array.isArray(value) ? value : [value] };
                    break;

                case 'examsAccepted':
                    filter.examsAccepted = { $in: Array.isArray(value) ? value : [value] };
                    break;

                case 'accreditation':
                    filter['accreditations.type'] = { $in: Array.isArray(value) ? value : [value] };
                    break;

                case 'placement':
                    // Boolean filter for placement availability
                    if (value === 'true' || value === true) {
                        filter['placementDetails.available'] = true;
                    }
                    break;

                // Direct match filters
                case 'ownership':
                case 'credentialType':
                case 'collegeCategory':
                case 'universityType':
                case 'gender':
                case 'admissionStatus':
                    filter[key] = value;
                    break;

                default:
                    // For any other filter, try direct match
                    if (typeof value === 'string') {
                        filter[key] = new RegExp(value, 'i');
                    } else {
                        filter[key] = value;
                    }
            }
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
        console.error('Error in getAllColleges:', error);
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

