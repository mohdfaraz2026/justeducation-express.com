/**
 * Stream Controller - Professional Edition
 * Handles stream operations with course/specialization aggregation
 */

const Stream = require('../models/Stream');
const Course = require('../models/Course');
const College = require('../models/College');

/**
 * Get all streams with college counts
 * GET /api/streams
 */
exports.getStreams = async (req, res) => {
    try {
        const streams = await Stream.find({ isActive: true })
            .sort({ name: 1 })
            .select('-__v');

        // Optionally include course counts
        if (req.query.includeCounts === 'true') {
            const streamsWithCounts = await Promise.all(
                streams.map(async (stream) => {
                    const courseCount = await Course.countDocuments({
                        streamId: stream._id,
                        isActive: true
                    });

                    return {
                        ...stream.toObject(),
                        totalCourses: courseCount
                    };
                })
            );

            return res.json({
                success: true,
                count: streamsWithCounts.length,
                data: streamsWithCounts
            });
        }

        res.json({
            success: true,
            count: streams.length,
            data: streams
        });

    } catch (error) {
        console.error('Error fetching streams:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch streams',
            error: error.message
        });
    }
};

/**
 * Get single stream by slug with courses
 * GET /api/streams/:slug
 */
exports.getStreamBySlug = async (req, res) => {
    try {
        const { slug } = req.params;

        const stream = await Stream.findOne({
            slug: slug.toLowerCase(),
            isActive: true
        });

        if (!stream) {
            return res.status(404).json({
                success: false,
                message: 'Stream not found'
            });
        }

        // Get courses for this stream
        const courses = await Course.find({
            streamId: stream._id,
            isActive: true
        }).select('name slug level duration');

        // Get college count
        const collegeCount = await College.countDocuments({
            streamId: stream._id,
            'status.isActive': true
        });

        res.json({
            success: true,
            data: {
                ...stream.toObject(),
                courses,
                totalColleges: collegeCount
            }
        });

    } catch (error) {
        console.error('Error fetching stream:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch stream',
            error: error.message
        });
    }
};

/**
 * Get courses for a specific stream
 * GET /api/streams/:slug/courses
 */
exports.getStreamCourses = async (req, res) => {
    try {
        const { slug } = req.params;

        const stream = await Stream.findOne({ slug: slug.toLowerCase() });

        if (!stream) {
            return res.status(404).json({
                success: false,
                message: 'Stream not found'
            });
        }

        const courses = await Course.find({
            streamId: stream._id,
            isActive: true
        }).sort({ level: 1, name: 1 });

        res.json({
            success: true,
            count: courses.length,
            data: courses
        });

    } catch (error) {
        console.error('Error fetching courses:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch courses',
            error: error.message
        });
    }
};

module.exports = exports;
