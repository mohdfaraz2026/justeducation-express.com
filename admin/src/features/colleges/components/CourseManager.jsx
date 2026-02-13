import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Check, ChevronRight } from 'lucide-react';
import api from '../../../services/api';

const CourseManager = ({ programs = [], onChange }) => {
    const [streams, setStreams] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch streams on component mount
    useEffect(() => {
        const fetchStreams = async () => {
            try {
                const response = await api.get('/streams');
                const streamsData = response.data?.data || response.data;

                if (Array.isArray(streamsData)) {
                    setStreams(streamsData);
                } else {
                    console.error('Streams API returned non-array data:', response.data);
                    setStreams([]);
                }
            } catch (error) {
                console.error('Error fetching streams:', error);
                setStreams([]);
            } finally {
                setLoading(false);
            }
        };

        fetchStreams();
    }, []);

    const getCoursesByStream = (streamId) => {
        const stream = streams.find(s => s.id === streamId || s._id === streamId);
        return stream?.subStreams || [];
    };

    const getSpecialisationsByCourse = (streamId, courseId) => {
        const courses = getCoursesByStream(streamId);
        const course = courses.find(c => c._id === courseId);
        return course?.specialisations || [];
    };

    const getStreamName = (streamId) => {
        const stream = streams.find(s => s.id === streamId || s._id === streamId);
        return stream?.name || '';
    };

    const getCourseName = (streamId, courseId) => {
        const courses = getCoursesByStream(streamId);
        const course = courses.find(c => c._id === courseId);
        return course?.name || '';
    };

    const getSpecialisationName = (streamId, courseId, specId) => {
        const specs = getSpecialisationsByCourse(streamId, courseId);
        const spec = specs.find(s => s._id === specId);
        return spec?.name || '';
    };

    // Auto-generate program name
    const generateProgramName = (streamId, courseId, specialisationId) => {
        if (!streamId || !courseId) return '';

        const courseName = getCourseName(streamId, courseId);
        const specName = specialisationId ? getSpecialisationName(streamId, courseId, specialisationId) : '';

        if (specName) {
            return `${courseName} in ${specName}`;
        }
        return courseName;
    };

    const handleProgramChange = (index, field, value) => {
        const updatedPrograms = [...programs];
        updatedPrograms[index] = { ...updatedPrograms[index], [field]: value };

        // Auto-fill program name when course or specialisation changes
        if (field === 'streamId' || field === 'courseId' || field === 'specialisationId') {
            const program = updatedPrograms[index];

            // Reset dependent fields
            if (field === 'streamId') {
                updatedPrograms[index].courseId = '';
                updatedPrograms[index].specialisationId = '';
            } else if (field === 'courseId') {
                updatedPrograms[index].specialisationId = '';
            }

            // Auto-generate name
            const autoName = generateProgramName(
                updatedPrograms[index].streamId,
                updatedPrograms[index].courseId,
                updatedPrograms[index].specialisationId
            );
            if (autoName) {
                updatedPrograms[index].name = autoName;
            }
        }

        onChange({ target: { name: 'programs', value: updatedPrograms } });
    };

    const addProgram = (e) => {
        e?.preventDefault();
        e?.stopPropagation();

        const newProgram = {
            streamId: '',
            courseId: '',
            specialisationId: '',
            name: '',
            duration: '',
            mode: '',
            views: '',
            interest: '',
            fees: '',
            seats: '',
            eligibility: '',
            examsAccepted: '',
            applicationDate: ''
        };

        onChange({ target: { name: 'programs', value: [...programs, newProgram] } });
    };

    const removeProgram = (index, e) => {
        e?.preventDefault();
        e?.stopPropagation();

        const updatedPrograms = programs.filter((_, i) => i !== index);
        onChange({ target: { name: 'programs', value: updatedPrograms } });
    };

    if (loading) {
        return <div className="text-center py-4">Loading streams...</div>;
    }

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        <span className="text-2xl">🎓</span> Programs Offered
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                        Add programs offered by the college (Stream → Course → Specialisation)
                    </p>
                </div>
            </div>

            {/* Programs List */}
            {programs.map((program, index) => {
                const availableCourses = getCoursesByStream(program.streamId);
                const availableSpecialisations = getSpecialisationsByCourse(program.streamId, program.courseId);

                const isStreamSelected = !!program.streamId;
                const isCourseSelected = !!program.courseId;

                return (
                    <div key={index} className="bg-white border-2 border-gray-200 rounded-xl p-6 shadow-sm">
                        {/* Program Header */}
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-[#F57C00] text-white rounded-full flex items-center justify-center font-bold">
                                    {index + 1}
                                </div>
                                <h4 className="font-semibold text-gray-900">Program #{index + 1}</h4>
                            </div>
                            <button
                                type="button"
                                onClick={(e) => removeProgram(index, e)}
                                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
                            >
                                <Trash2 className="w-4 h-4" />
                                Remove
                            </button>
                        </div>

                        {/* Step Indicators */}
                        <div className="flex items-center gap-2 mb-6 text-sm">
                            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${isStreamSelected ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                                {isStreamSelected && <Check className="w-4 h-4" />}
                                <span className="font-medium">1. Stream</span>
                            </div>
                            <ChevronRight className="w-4 h-4 text-gray-400" />
                            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${isCourseSelected ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                                {isCourseSelected && <Check className="w-4 h-4" />}
                                <span className="font-medium">2. Course</span>
                            </div>
                            <ChevronRight className="w-4 h-4 text-gray-400" />
                            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${program.specialisationId ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                                {program.specialisationId && <Check className="w-4 h-4" />}
                                <span className="font-medium">3. Specialisation</span>
                            </div>
                        </div>

                        {/* Selection Section - Blue */}
                        <div className="bg-blue-50 rounded-lg p-4 mb-4">
                            <h5 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                                <span>📚</span> Program Selection
                            </h5>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {/* Stream */}
                                <div>
                                    <label className="block text-sm font-semibold text-blue-900 mb-2">
                                        Stream *
                                    </label>
                                    <select
                                        value={program.streamId || ''}
                                        onChange={(e) => handleProgramChange(index, 'streamId', e.target.value)}
                                        className="w-full px-4 py-2.5 border-2 border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
                                        required
                                    >
                                        <option value="">Select Stream</option>
                                        {streams.map(stream => (
                                            <option key={stream._id} value={stream.id}>
                                                {stream.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Course */}
                                <div>
                                    <label className="block text-sm font-semibold text-blue-900 mb-2">
                                        Course *
                                    </label>
                                    <select
                                        value={program.courseId || ''}
                                        onChange={(e) => handleProgramChange(index, 'courseId', e.target.value)}
                                        disabled={!isStreamSelected}
                                        className="w-full px-4 py-2.5 border-2 border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white disabled:bg-gray-100 disabled:cursor-not-allowed"
                                        required
                                    >
                                        <option value="">Select Course</option>
                                        {availableCourses.map(course => (
                                            <option key={course._id} value={course._id}>
                                                {course.name}
                                            </option>
                                        ))}
                                    </select>
                                    {!isStreamSelected && (
                                        <p className="text-xs text-gray-500 mt-1">Select a stream first</p>
                                    )}
                                </div>

                                {/* Specialisation */}
                                <div>
                                    <label className="block text-sm font-semibold text-blue-900 mb-2">
                                        Specialisation
                                    </label>
                                    <select
                                        value={program.specialisationId || ''}
                                        onChange={(e) => handleProgramChange(index, 'specialisationId', e.target.value)}
                                        disabled={!isCourseSelected}
                                        className="w-full px-4 py-2.5 border-2 border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white disabled:bg-gray-100 disabled:cursor-not-allowed"
                                    >
                                        <option value="">No Specialisation</option>
                                        {availableSpecialisations.map(spec => (
                                            <option key={spec._id} value={spec._id}>
                                                {spec.name}
                                            </option>
                                        ))}
                                    </select>
                                    {!isCourseSelected && (
                                        <p className="text-xs text-gray-500 mt-1">Select a course first</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Basic Details Section - Orange */}
                        <div className="bg-orange-50 rounded-lg p-4 mb-4">
                            <h5 className="font-semibold text-orange-900 mb-3 flex items-center gap-2">
                                <span>📋</span> Basic Details
                            </h5>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {/* Program Name */}
                                <div className="md:col-span-3">
                                    <label className="block text-sm font-semibold text-orange-900 mb-2">
                                        Program Display Name *
                                    </label>
                                    <input
                                        type="text"
                                        value={program.name}
                                        onChange={(e) => handleProgramChange(index, 'name', e.target.value)}
                                        className="w-full px-4 py-2.5 border-2 border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                                        placeholder="e.g., B.Tech in Computer Science"
                                        required
                                    />
                                    <p className="text-xs text-gray-600 mt-1">Auto-filled from selection, you can edit it</p>
                                </div>

                                {/* Duration */}
                                <div>
                                    <label className="block text-sm font-semibold text-orange-900 mb-2">
                                        Duration
                                    </label>
                                    <select
                                        value={program.duration || ''}
                                        onChange={(e) => handleProgramChange(index, 'duration', e.target.value)}
                                        className="w-full px-4 py-2.5 border-2 border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                                    >
                                        <option value="">Select Duration</option>
                                        <option value="1 Year">1 Year</option>
                                        <option value="2 Years">2 Years</option>
                                        <option value="3 Years">3 Years</option>
                                        <option value="4 Years">4 Years</option>
                                        <option value="5 Years">5 Years</option>
                                        <option value="6 Years">6 Years</option>
                                    </select>
                                </div>

                                {/* Mode */}
                                <div>
                                    <label className="block text-sm font-semibold text-orange-900 mb-2">
                                        Mode of Study
                                    </label>
                                    <select
                                        value={program.mode || ''}
                                        onChange={(e) => handleProgramChange(index, 'mode', e.target.value)}
                                        className="w-full px-4 py-2.5 border-2 border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                                    >
                                        <option value="">Select Mode</option>
                                        <option value="Full-time">Full-time</option>
                                        <option value="Part-time">Part-time</option>
                                        <option value="Distance">Distance</option>
                                        <option value="Online">Online</option>
                                    </select>
                                </div>

                                {/* Seats */}
                                <div>
                                    <label className="block text-sm font-semibold text-orange-900 mb-2">
                                        Total Seats
                                    </label>
                                    <input
                                        type="text"
                                        value={program.seats || ''}
                                        onChange={(e) => handleProgramChange(index, 'seats', e.target.value)}
                                        className="w-full px-4 py-2.5 border-2 border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                                        placeholder="e.g., 120"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Admission Details Section - Green */}
                        <div className="bg-green-50 rounded-lg p-4 mb-4">
                            <h5 className="font-semibold text-green-900 mb-3 flex items-center gap-2">
                                <span>✅</span> Admission Details
                            </h5>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* Fees */}
                                <div>
                                    <label className="block text-sm font-semibold text-green-900 mb-2">
                                        Fees
                                    </label>
                                    <input
                                        type="text"
                                        value={program.fees || ''}
                                        onChange={(e) => handleProgramChange(index, 'fees', e.target.value)}
                                        className="w-full px-4 py-2.5 border-2 border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                                        placeholder="e.g., ₹1.61 Lakhs - 2.42 Lakhs"
                                    />
                                </div>

                                {/* Eligibility */}
                                <div>
                                    <label className="block text-sm font-semibold text-green-900 mb-2">
                                        Eligibility
                                    </label>
                                    <input
                                        type="text"
                                        value={program.eligibility || ''}
                                        onChange={(e) => handleProgramChange(index, 'eligibility', e.target.value)}
                                        className="w-full px-4 py-2.5 border-2 border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                                        placeholder="e.g., 10+2 (PCM) with 45%"
                                    />
                                </div>

                                {/* Exams Accepted */}
                                <div>
                                    <label className="block text-sm font-semibold text-green-900 mb-2">
                                        Exams Accepted
                                    </label>
                                    <input
                                        type="text"
                                        value={program.examsAccepted || ''}
                                        onChange={(e) => handleProgramChange(index, 'examsAccepted', e.target.value)}
                                        className="w-full px-4 py-2.5 border-2 border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                                        placeholder="e.g., JEE Main, MHT CET"
                                    />
                                </div>

                                {/* Application Date */}
                                <div>
                                    <label className="block text-sm font-semibold text-green-900 mb-2">
                                        Application Date
                                    </label>
                                    <input
                                        type="text"
                                        value={program.applicationDate || ''}
                                        onChange={(e) => handleProgramChange(index, 'applicationDate', e.target.value)}
                                        className="w-full px-4 py-2.5 border-2 border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                                        placeholder="e.g., 22 Aug 2025"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Statistics Section - Purple */}
                        <div className="bg-purple-50 rounded-lg p-4">
                            <h5 className="font-semibold text-purple-900 mb-3 flex items-center gap-2">
                                <span>📊</span> Program Statistics
                            </h5>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* Views */}
                                <div>
                                    <label className="block text-sm font-semibold text-purple-900 mb-2">
                                        Views
                                    </label>
                                    <input
                                        type="text"
                                        value={program.views || ''}
                                        onChange={(e) => handleProgramChange(index, 'views', e.target.value)}
                                        className="w-full px-4 py-2.5 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                        placeholder="e.g., 1234"
                                    />
                                </div>

                                {/* Interest */}
                                <div>
                                    <label className="block text-sm font-semibold text-purple-900 mb-2">
                                        Interest
                                    </label>
                                    <input
                                        type="text"
                                        value={program.interest || ''}
                                        onChange={(e) => handleProgramChange(index, 'interest', e.target.value)}
                                        className="w-full px-4 py-2.5 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                        placeholder="e.g., 1188"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}

            {/* Add Program Button */}
            <button
                type="button"
                onClick={addProgram}
                className="w-full px-5 py-3 bg-[#F57C00] text-white rounded-lg hover:bg-[#E67300] transition-colors flex items-center justify-center gap-2 font-medium shadow-md hover:shadow-lg"
            >
                <Plus className="w-5 h-5" /> Add Program
            </button>
        </div>
    );
};

export default CourseManager;
