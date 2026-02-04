const FilterConfig = require('../models/FilterConfig');
const FilterOption = require('../models/FilterOption');
const Stream = require('../models/Stream');

/**
 * Sync courses from Streams to Course filter options
 * This replaces the manual seeder script
 */
exports.syncCoursesFromStreams = async (req, res) => {
    try {
        // Fetch all streams from database
        const streams = await Stream.find({});

        if (streams.length === 0) {
            return res.status(200).json({
                success: true,
                message: 'No streams found to sync',
                data: { synced: 0 }
            });
        }

        // Delete existing Courses filter options
        await FilterOption.deleteMany({ filterId: 'courses' });

        // Extract all courses (subStreams) from all streams
        const allCourses = [];
        let order = 0;

        streams.forEach(stream => {
            if (stream.subStreams && stream.subStreams.length > 0) {
                stream.subStreams.forEach(course => {
                    allCourses.push({
                        filterId: 'courses',
                        value: course.name,
                        label: `${course.name} (${stream.name})`,
                        order: order++,
                        isActive: true,
                        metadata: {
                            streamName: stream.name,
                            streamId: stream.id,
                            courseCode: course.code || '',
                            duration: course.duration || '',
                            slug: course.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
                        }
                    });
                });
            }
        });

        // Insert new course options
        if (allCourses.length > 0) {
            await FilterOption.insertMany(allCourses);
        }

        res.status(200).json({
            success: true,
            message: `Successfully synced ${allCourses.length} courses from ${streams.length} streams`,
            data: {
                synced: allCourses.length,
                streams: streams.length
            }
        });
    } catch (error) {
        console.error('Error syncing courses:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to sync courses',
            error: error.message
        });
    }
};
