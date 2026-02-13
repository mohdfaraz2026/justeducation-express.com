/**
 * Professional Grade Stream/Course/Specialisation Filter Sync
 * Features:
 * - Upsert (update existing, insert new) instead of delete-all
 * - Targeted sync by stream ID (only sync changed stream)
 * - Deduplication for courses and specialisations
 * - Cleanup stale options
 */
const FilterConfig = require('../models/FilterConfig');
const FilterOption = require('../models/FilterOption');
const Stream = require('../models/Stream');

/**
 * Sync filter options for a specific stream or all streams
 * @param {string|null} streamId - If provided, only sync this stream. Null = sync all.
 */
const syncStreamFilters = async (streamId = null) => {
    try {
        const startTime = Date.now();
        console.log(`🔄 Syncing filters${streamId ? ` for stream: ${streamId}` : ' for all streams'}...`);

        // Fetch streams
        const query = streamId ? { id: streamId, isActive: true } : { isActive: true };
        const streams = await Stream.find(query).lean();

        if (streams.length === 0) {
            console.log('⚠️ No streams found to sync');
            return { success: true, synced: 0 };
        }

        let streamCount = 0, courseCount = 0, specCount = 0;

        // Use bulkWrite for atomic operations
        const streamOps = [];
        const courseOps = [];
        const specOps = [];

        // Track existing values for deduplication
        const seenCourses = new Set();
        const seenSpecs = new Set();

        for (const stream of streams) {
            // ========== STREAM OPTIONS ==========
            streamOps.push({
                updateOne: {
                    filter: { filterId: 'stream', value: stream.name },
                    update: {
                        $set: {
                            filterId: 'stream',
                            value: stream.name,
                            label: stream.name,
                            isActive: true,
                            metadata: {
                                streamId: stream.id,
                                slug: stream.id,
                                color: stream.color || '',
                                image: stream.image || ''
                            }
                        }
                    },
                    upsert: true
                }
            });
            streamCount++;

            // ========== COURSE OPTIONS ==========
            if (stream.subStreams && stream.subStreams.length > 0) {
                for (const course of stream.subStreams) {
                    // Dedupe key: course name + stream id
                    const courseKey = `${course.name.toLowerCase()}_${stream.id}`;

                    if (!seenCourses.has(courseKey)) {
                        seenCourses.add(courseKey);

                        courseOps.push({
                            updateOne: {
                                filter: {
                                    filterId: 'courses',
                                    value: course.name,
                                    'metadata.streamId': stream.id
                                },
                                update: {
                                    $set: {
                                        filterId: 'courses',
                                        value: course.name,
                                        label: `${course.name} (${stream.name})`,
                                        isActive: true,
                                        metadata: {
                                            streamName: stream.name,
                                            streamId: stream.id,
                                            courseCode: course.code || '',
                                            duration: course.duration || '',
                                            slug: course.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
                                        }
                                    }
                                },
                                upsert: true
                            }
                        });
                        courseCount++;
                    }

                    // ========== SPECIALISATION OPTIONS ==========
                    if (course.specialisations && course.specialisations.length > 0) {
                        for (const spec of course.specialisations) {
                            // Dedupe key: spec name + course name + stream id
                            const specKey = `${spec.name.toLowerCase()}_${course.name.toLowerCase()}_${stream.id}`;

                            if (!seenSpecs.has(specKey)) {
                                seenSpecs.add(specKey);

                                specOps.push({
                                    updateOne: {
                                        filter: {
                                            filterId: 'specialisation',
                                            value: spec.name,
                                            'metadata.courseName': course.name,
                                            'metadata.streamId': stream.id
                                        },
                                        update: {
                                            $set: {
                                                filterId: 'specialisation',
                                                value: spec.name,
                                                label: `${spec.name} (${course.name})`,
                                                isActive: true,
                                                metadata: {
                                                    streamName: stream.name,
                                                    streamId: stream.id,
                                                    courseName: course.name,
                                                    courseCode: course.code || '',
                                                    specCode: spec.code || '',
                                                    slug: spec.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
                                                }
                                            }
                                        },
                                        upsert: true
                                    }
                                });
                                specCount++;
                            }
                        }
                    }
                }
            }
        }

        // Execute bulk operations
        const results = [];
        if (streamOps.length > 0) {
            results.push(await FilterOption.bulkWrite(streamOps, { ordered: false }));
        }
        if (courseOps.length > 0) {
            results.push(await FilterOption.bulkWrite(courseOps, { ordered: false }));
        }
        if (specOps.length > 0) {
            results.push(await FilterOption.bulkWrite(specOps, { ordered: false }));
        }

        // Cleanup stale options for this stream (if targeted sync)
        if (streamId) {
            await cleanupStaleOptions(streamId, streams[0]);
        }

        const duration = Date.now() - startTime;
        console.log(`✅ Synced in ${duration}ms: ${streamCount} streams, ${courseCount} courses, ${specCount} specialisations`);

        return {
            success: true,
            duration,
            synced: { streams: streamCount, courses: courseCount, specialisations: specCount }
        };
    } catch (error) {
        console.error('❌ Error syncing stream filters:', error.message);
        return { success: false, error: error.message };
    }
};

/**
 * Remove filter options for courses/specs that no longer exist in the stream
 */
const cleanupStaleOptions = async (streamId, stream) => {
    try {
        // Get current course/spec names from stream
        const currentCourseNames = new Set();
        const currentSpecNames = new Set();

        if (stream.subStreams) {
            for (const course of stream.subStreams) {
                currentCourseNames.add(course.name);
                if (course.specialisations) {
                    for (const spec of course.specialisations) {
                        currentSpecNames.add(`${spec.name}|${course.name}`);
                    }
                }
            }
        }

        // Remove courses that no longer exist
        const staleCourses = await FilterOption.find({
            filterId: 'courses',
            'metadata.streamId': streamId
        });

        for (const opt of staleCourses) {
            if (!currentCourseNames.has(opt.value)) {
                await FilterOption.deleteOne({ _id: opt._id });
                console.log(`🗑️ Removed stale course: ${opt.value}`);
            }
        }

        // Remove specs that no longer exist
        const staleSpecs = await FilterOption.find({
            filterId: 'specialisation',
            'metadata.streamId': streamId
        });

        for (const opt of staleSpecs) {
            const key = `${opt.value}|${opt.metadata?.courseName}`;
            if (!currentSpecNames.has(key)) {
                await FilterOption.deleteOne({ _id: opt._id });
                console.log(`🗑️ Removed stale specialisation: ${opt.value}`);
            }
        }
    } catch (error) {
        console.error('⚠️ Error cleaning up stale options:', error.message);
    }
};

/**
 * Full resync - clears and rebuilds all filter options
 * Use sparingly (e.g., initial setup or fixing data issues)
 */
const fullResyncFilters = async () => {
    console.log('🔄 Starting FULL filter resync...');

    // Clear all stream-related filter options
    await FilterOption.deleteMany({ filterId: { $in: ['stream', 'courses', 'specialisation'] } });

    // Sync all streams
    return await syncStreamFilters(null);
};

module.exports = {
    syncStreamFilters,
    cleanupStaleOptions,
    fullResyncFilters
};
