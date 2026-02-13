/**
 * Course Controller
 * Manages courses and their specializations
 */

const Course = require('../models/Course');
const Specialization = require('../models/Specialization');
const Stream = require('../models/Stream');

/**
 * Get all courses (optionally filtered by stream)
 * GET /api/courses?stream=engineering
 */
exports.getCourses = async (req, res) => {
    try {
        const { stream, level } = req.query;
        const query = { isActive: true };

        // Filter by stream
        if (stream) {
            const streamDoc = await Stream.findOne({ slug: stream.toLowerCase() });
            if (streamDoc) {
                query.streamId = streamDoc._id;
            }
        }

        // Filter by level
        if (level) {
            query.level = level;
        }

        const courses = await Course.find(query)
            .populate('streamId', 'name slug icon')
            .sort({ level: 1, name: 1 })
            .select('-__v');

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

/**
 * Get single course by slug with specializations
 * GET /api/courses/:slug
 */
exports.getCourseBySlug = async (req, res) => {
    try {
        const { slug } = req.params;

        const course = await Course.findOne({
            slug: slug.toLowerCase(),
            isActive: true
        }).populate('streamId', 'name slug icon');

        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        // Get specializations for this course
        const specializations = await Specialization.find({
            courseId: course._id,
            isActive: true
        }).select('name slug shortName description');

        res.json({
            success: true,
            data: {
                ...course.toObject(),
                specializations
            }
        });

    } catch (error) {
        console.error('Error fetching course:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch course',
            error: error.message
        });
    }
};

/**
 * Get specializations for a course
 * GET /api/courses/:slug/specializations
 */
exports.getCourseSpecializations = async (req, res) => {
    try {
        const { slug } = req.params;

        const course = await Course.findOne({ slug: slug.toLowerCase() });

        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        const specializations = await Specialization.find({
            courseId: course._id,
            isActive: true
        }).sort({ name: 1 });

        res.json({
            success: true,
            count: specializations.length,
            data: specializations
        });

    } catch (error) {
        console.error('Error fetching specializations:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch specializations',
            error: error.message
        });
    }
};

module.exports = exports;
