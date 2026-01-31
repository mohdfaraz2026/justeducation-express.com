const Stream = require('../models/Stream');
const College = require('../models/College');

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const normalizeStreamKey = (value) => String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[_\s]+/g, '-')
    .replace(/-+/g, '-');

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

// @desc    Get all active streams
// @route   GET /api/streams
// @access  Public
exports.getAllStreams = async (req, res) => {
    try {
        const streams = await Stream.find({ isActive: true }).sort({ name: 1 }).lean();

        const collegeCounts = await College.aggregate([
            { $match: { isActive: true } },
            { $group: { _id: '$stream', totalColleges: { $sum: 1 } } }
        ]);

        const countMap = collegeCounts.reduce((acc, item) => {
            const key = normalizeStreamKey(item._id);
            if (key) acc[key] = (acc[key] || 0) + item.totalColleges;
            return acc;
        }, {});

        const streamsWithCounts = streams.map((stream) => ({
            ...stream,
            totalColleges: countMap[normalizeStreamKey(stream.id)] || 0
        }));

        res.status(200).json({
            success: true,
            count: streamsWithCounts.length,
            data: streamsWithCounts
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};

// @desc    Get single stream by ID
// @route   GET /api/streams/:id
// @access  Public
exports.getStreamById = async (req, res) => {
    try {
        const stream = await Stream.findOne({ id: req.params.id, isActive: true }).lean();

        if (!stream) {
            return res.status(404).json({
                success: false,
                message: 'Stream not found'
            });
        }

        const streamRegex = buildStreamMatchRegex(stream.id);
        const totalColleges = await College.countDocuments({
            isActive: true,
            ...(streamRegex ? { stream: streamRegex } : { stream: stream.id })
        });

        res.status(200).json({
            success: true,
            data: {
                ...stream,
                totalColleges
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

// @desc    Create new stream (Admin only)
// @route   POST /api/admin/streams
// @access  Private
exports.createStream = async (req, res) => {
    try {
        const stream = await Stream.create(req.body);

        res.status(201).json({
            success: true,
            message: 'Stream created successfully',
            data: stream
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'Stream with this ID already exists'
            });
        }

        res.status(400).json({
            success: false,
            message: 'Failed to create stream',
            error: error.message
        });
    }
};

// @desc    Update stream (Admin only)
// @route   PUT /api/admin/streams/:id
// @access  Private
exports.updateStream = async (req, res) => {
    try {
        const stream = await Stream.findOneAndUpdate(
            { id: req.params.id },
            req.body,
            { new: true, runValidators: true }
        );

        if (!stream) {
            return res.status(404).json({
                success: false,
                message: 'Stream not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Stream updated successfully',
            data: stream
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Failed to update stream',
            error: error.message
        });
    }
};

// @desc    Delete stream (Admin only)
// @route   DELETE /api/admin/streams/:id
// @access  Private
exports.deleteStream = async (req, res) => {
    try {
        const stream = await Stream.findOneAndDelete({ id: req.params.id });

        if (!stream) {
            return res.status(404).json({
                success: false,
                message: 'Stream not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Stream deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete stream',
            error: error.message
        });
    }
};

// @desc    Get all streams including inactive (Admin only)
// @route   GET /api/admin/streams
// @access  Private
exports.getAllStreamsAdmin = async (req, res) => {
    try {
        const streams = await Stream.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: streams.length,
            data: streams
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};

// @desc    Add sub-stream to a stream (Admin only)
// @route   POST /api/admin/streams/:id/substreams
// @access  Private
exports.addSubStream = async (req, res) => {
    try {
        const { name, code, duration, description } = req.body;

        const stream = await Stream.findOne({ id: req.params.id });

        if (!stream) {
            return res.status(404).json({
                success: false,
                message: 'Stream not found'
            });
        }

        stream.subStreams.push({ name, code, duration, description });
        await stream.save();

        res.status(200).json({
            success: true,
            message: 'Sub-stream added successfully',
            data: stream
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Failed to add sub-stream',
            error: error.message
        });
    }
};

// @desc    Update sub-stream (Admin only)
// @route   PUT /api/admin/streams/:id/substreams/:subStreamId
// @access  Private
exports.updateSubStream = async (req, res) => {
    try {
        const stream = await Stream.findOne({ id: req.params.id });

        if (!stream) {
            return res.status(404).json({
                success: false,
                message: 'Stream not found'
            });
        }

        const subStream = stream.subStreams.id(req.params.subStreamId);

        if (!subStream) {
            return res.status(404).json({
                success: false,
                message: 'Sub-stream not found'
            });
        }

        Object.assign(subStream, req.body);
        await stream.save();

        res.status(200).json({
            success: true,
            message: 'Sub-stream updated successfully',
            data: stream
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Failed to update sub-stream',
            error: error.message
        });
    }
};

// @desc    Delete sub-stream (Admin only)
// @route   DELETE /api/admin/streams/:id/substreams/:subStreamId
// @access  Private
exports.deleteSubStream = async (req, res) => {
    try {
        const stream = await Stream.findOne({ id: req.params.id });

        if (!stream) {
            return res.status(404).json({
                success: false,
                message: 'Stream not found'
            });
        }

        stream.subStreams = stream.subStreams.filter(
            sub => sub._id.toString() !== req.params.subStreamId
        );

        await stream.save();

        res.status(200).json({
            success: true,
            message: 'Sub-stream deleted successfully',
            data: stream
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Failed to delete sub-stream',
            error: error.message
        });
    }
};
