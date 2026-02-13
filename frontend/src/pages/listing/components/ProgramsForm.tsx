import React, { useState, useEffect } from 'react';
import { FaPlus, FaTrash, FaEye, FaHeart, FaRupeeSign, FaGraduationCap, FaCalendarAlt, FaStream, FaClock, FaUsers, FaClipboardList } from 'react-icons/fa';
import api from '../../../services/api';

interface ProgramsFormProps {
    formData: any;
    setFormData: React.Dispatch<React.SetStateAction<any>>;
}

interface Stream {
    _id: string;
    id: string;
    name: string;
    subStreams: Course[];
}

interface Course {
    _id: string;
    name: string;
    code: string;
    specialisations?: Specialisation[];
}

interface Specialisation {
    _id: string;
    name: string;
    code: string;
}

const ProgramsForm: React.FC<ProgramsFormProps> = ({ formData, setFormData }) => {
    const [streams, setStreams] = useState<Stream[]>([]);
    const [loading, setLoading] = useState(true);

    // Fetch streams on component mount
    useEffect(() => {
        const fetchStreams = async () => {
            try {
                const response = await api.get('/streams');
                // API returns {success, count, data: [...]} structure
                const streamsData = response.data?.data || response.data;

                if (Array.isArray(streamsData)) {
                    setStreams(streamsData);
                } else {
                    console.error('Streams API returned non-array data:', response.data);
                    setStreams([]);
                }
            } catch (error) {
                console.error('Error fetching streams:', error);
                setStreams([]); // Set empty array on error
            } finally {
                setLoading(false);
            }
        };

        fetchStreams();
    }, []);

    const getCoursesByStream = (streamId: string): Course[] => {
        const stream = streams.find(s => s.id === streamId || s._id === streamId);
        return stream?.subStreams || [];
    };

    const getSpecialisationsByCourse = (streamId: string, courseId: string): Specialisation[] => {
        const courses = getCoursesByStream(streamId);
        const course = courses.find(c => c._id === courseId);
        return course?.specialisations || [];
    };

    const getStreamName = (streamId: string): string => {
        const stream = streams.find(s => s.id === streamId || s._id === streamId);
        return stream?.name || '';
    };

    const getCourseName = (streamId: string, courseId: string): string => {
        const courses = getCoursesByStream(streamId);
        const course = courses.find(c => c._id === courseId);
        return course?.name || '';
    };

    const getSpecialisationName = (streamId: string, courseId: string, specId: string): string => {
        const specs = getSpecialisationsByCourse(streamId, courseId);
        const spec = specs.find(s => s._id === specId);
        return spec?.name || '';
    };

    // Auto-generate program name
    const generateProgramName = (streamId: string, courseId: string, specialisationId?: string): string => {
        if (!streamId || !courseId) return '';

        const courseName = getCourseName(streamId, courseId);
        const specName = specialisationId ? getSpecialisationName(streamId, courseId, specialisationId) : '';

        if (specName) {
            return `${courseName} in ${specName}`;
        }
        return courseName;
    };

    const handleProgramChange = (index: number, field: string, value: any) => {
        const updatedPrograms = [...formData.programs];
        updatedPrograms[index] = { ...updatedPrograms[index], [field]: value };

        // Clear dependent fields when stream/course changes
        if (field === 'streamId') {
            updatedPrograms[index].courseId = '';
            updatedPrograms[index].specialisationId = '';
            updatedPrograms[index].name = '';
        } else if (field === 'courseId') {
            updatedPrograms[index].specialisationId = '';
            // Auto-fill program name
            const autoName = generateProgramName(updatedPrograms[index].streamId, value);
            if (autoName && !updatedPrograms[index].name) {
                updatedPrograms[index].name = autoName;
            }
        } else if (field === 'specialisationId' && value) {
            // Update program name with specialisation
            const autoName = generateProgramName(
                updatedPrograms[index].streamId,
                updatedPrograms[index].courseId,
                value
            );
            if (autoName) {
                updatedPrograms[index].name = autoName;
            }
        }

        setFormData((prev: any) => ({ ...prev, programs: updatedPrograms }));
    };

    const addProgram = (e?: React.MouseEvent<HTMLButtonElement>) => {
        e?.preventDefault(); // Prevent any form submission
        e?.stopPropagation(); // Stop event bubbling

        setFormData((prev: any) => ({
            ...prev,
            programs: [...prev.programs, {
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
            }]
        }));
    };

    const removeProgram = (index: number, e?: React.MouseEvent<HTMLButtonElement>) => {
        e?.preventDefault(); // Prevent any form submission
        e?.stopPropagation(); // Stop event bubbling

        const updatedPrograms = formData.programs.filter((_: any, i: number) => i !== index);
        setFormData((prev: any) => ({ ...prev, programs: updatedPrograms }));
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#F57C00]"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-orange-50 p-4 rounded-lg border-l-4 border-[#F57C00]">
                <h3 className="text-lg font-bold text-[#0B3C5D] mb-1 flex items-center gap-2">
                    <FaGraduationCap className="w-5 h-5" />
                    Programs Offered
                </h3>
                <p className="text-sm text-gray-600">Add programs offered by the college (Stream → Course → Specialisation)</p>
            </div>

            {formData.programs.map((program: any, index: number) => (
                <div key={index} className="border-2 border-gray-200 rounded-lg p-6 bg-white shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-center mb-6">
                        <h4 className="font-semibold text-[#0B3C5D] flex items-center gap-2">
                            <span className="bg-[#F57C00] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">
                                {index + 1}
                            </span>
                            Program #{index + 1}
                        </h4>
                        <button
                            type="button"
                            onClick={() => removeProgram(index)}
                            className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
                        >
                            <FaTrash className="w-4 h-4" /> Remove
                        </button>
                    </div>

                    {/* Step Indicators */}
                    <div className="mb-6 flex items-center gap-2 text-sm">
                        <span className={`px-3 py-1 rounded-full ${program.streamId ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                            1. Stream {program.streamId && '✓'}
                        </span>
                        <span className="text-gray-400">→</span>
                        <span className={`px-3 py-1 rounded-full ${program.courseId ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                            2. Course {program.courseId && '✓'}
                        </span>
                        <span className="text-gray-400">→</span>
                        <span className={`px-3 py-1 rounded-full ${program.specialisationId ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}>
                            3. Specialisation {program.specialisationId && '✓'}
                        </span>
                    </div>

                    {/* SELECTION SECTION */}
                    <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <h5 className="font-semibold text-[#0B3C5D] mb-3 flex items-center gap-2">
                            <FaClipboardList className="w-4 h-4 text-[#F57C00]" />
                            Program Selection
                        </h5>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* Stream Selection */}
                            <div>
                                <label className="block text-sm font-medium text-[#0B3C5D] mb-2 flex items-center gap-2">
                                    <FaStream className="w-4 h-4 text-[#F57C00]" />
                                    Stream *
                                </label>
                                <select
                                    value={program.streamId || ''}
                                    onChange={(e) => handleProgramChange(index, 'streamId', e.target.value)}
                                    className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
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

                            {/* Course Selection */}
                            <div>
                                <label className="block text-sm font-medium text-[#0B3C5D] mb-2 flex items-center gap-2">
                                    <FaGraduationCap className="w-4 h-4 text-[#F57C00]" />
                                    Course *
                                </label>
                                <select
                                    value={program.courseId || ''}
                                    onChange={(e) => handleProgramChange(index, 'courseId', e.target.value)}
                                    disabled={!program.streamId}
                                    className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                                    required
                                >
                                    <option value="">Select Course</option>
                                    {program.streamId && getCoursesByStream(program.streamId).map(course => (
                                        <option key={course._id} value={course._id}>
                                            {course.name} ({course.code})
                                        </option>
                                    ))}
                                </select>
                                {!program.streamId && (
                                    <p className="text-xs text-gray-500 mt-1">Select a stream first</p>
                                )}
                            </div>

                            {/* Specialisation Selection */}
                            <div>
                                <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                                    Specialisation
                                </label>
                                <select
                                    value={program.specialisationId || ''}
                                    onChange={(e) => handleProgramChange(index, 'specialisationId', e.target.value)}
                                    disabled={!program.courseId}
                                    className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                                >
                                    <option value="">No Specialisation</option>
                                    {program.courseId && getSpecialisationsByCourse(program.streamId, program.courseId).map(spec => (
                                        <option key={spec._id} value={spec._id}>
                                            {spec.name} ({spec.code})
                                        </option>
                                    ))}
                                </select>
                                {!program.courseId && (
                                    <p className="text-xs text-gray-500 mt-1">Select a course first</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* BASIC DETAILS SECTION */}
                    <div className="mb-6 p-4 bg-orange-50 rounded-lg border border-orange-200">
                        <h5 className="font-semibold text-[#0B3C5D] mb-3">Basic Details</h5>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* Program Name */}
                            <div className="md:col-span-3">
                                <label className="block text-sm font-medium text-[#0B3C5D] mb-2 flex items-center gap-2">
                                    <FaGraduationCap className="w-4 h-4 text-[#F57C00]" />
                                    Program Display Name *
                                </label>
                                <input
                                    type="text"
                                    value={program.name}
                                    onChange={(e) => handleProgramChange(index, 'name', e.target.value)}
                                    className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                                    placeholder="e.g., B.Tech in Computer Science"
                                    required
                                />
                                <p className="text-xs text-gray-500 mt-1">Auto-filled from selection, you can edit it</p>
                            </div>

                            {/* Duration */}
                            <div>
                                <label className="block text-sm font-medium text-[#0B3C5D] mb-2 flex items-center gap-2">
                                    <FaClock className="w-4 h-4 text-[#F57C00]" />
                                    Duration
                                </label>
                                <select
                                    value={program.duration || ''}
                                    onChange={(e) => handleProgramChange(index, 'duration', e.target.value)}
                                    className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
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
                                <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                                    Mode of Study
                                </label>
                                <select
                                    value={program.mode || ''}
                                    onChange={(e) => handleProgramChange(index, 'mode', e.target.value)}
                                    className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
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
                                <label className="block text-sm font-medium text-[#0B3C5D] mb-2 flex items-center gap-2">
                                    <FaUsers className="w-4 h-4 text-[#F57C00]" />
                                    Total Seats
                                </label>
                                <input
                                    type="text"
                                    value={program.seats || ''}
                                    onChange={(e) => handleProgramChange(index, 'seats', e.target.value)}
                                    className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                                    placeholder="e.g., 120"
                                />
                            </div>
                        </div>
                    </div>

                    {/* ADMISSION DETAILS SECTION */}
                    <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
                        <h5 className="font-semibold text-[#0B3C5D] mb-3">Admission Details</h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Fees */}
                            <div>
                                <label className="block text-sm font-medium text-[#0B3C5D] mb-2 flex items-center gap-2">
                                    <FaRupeeSign className="w-4 h-4 text-[#F57C00]" />
                                    Fees
                                </label>
                                <input
                                    type="text"
                                    value={program.fees}
                                    onChange={(e) => handleProgramChange(index, 'fees', e.target.value)}
                                    className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                                    placeholder="e.g., ₹1.61 Lakhs - 2.42 Lakhs"
                                />
                            </div>

                            {/* Eligibility */}
                            <div>
                                <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                                    Eligibility
                                </label>
                                <input
                                    type="text"
                                    value={program.eligibility}
                                    onChange={(e) => handleProgramChange(index, 'eligibility', e.target.value)}
                                    className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                                    placeholder="e.g., 10+2 (PCM) with 45%"
                                />
                            </div>

                            {/* Exams Accepted */}
                            <div>
                                <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                                    Exams Accepted
                                </label>
                                <input
                                    type="text"
                                    value={program.examsAccepted || ''}
                                    onChange={(e) => handleProgramChange(index, 'examsAccepted', e.target.value)}
                                    className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                                    placeholder="e.g., JEE Main, MHT CET"
                                />
                            </div>

                            {/* Application Date */}
                            <div>
                                <label className="block text-sm font-medium text-[#0B3C5D] mb-2 flex items-center gap-2">
                                    <FaCalendarAlt className="w-4 h-4 text-[#F57C00]" />
                                    Application Date
                                </label>
                                <input
                                    type="text"
                                    value={program.applicationDate}
                                    onChange={(e) => handleProgramChange(index, 'applicationDate', e.target.value)}
                                    className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                                    placeholder="e.g., 22 Aug 2025"
                                />
                            </div>
                        </div>
                    </div>

                    {/* STATISTICS SECTION */}
                    <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <h5 className="font-semibold text-[#0B3C5D] mb-3">Program Statistics</h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Views */}
                            <div>
                                <label className="block text-sm font-medium text-[#0B3C5D] mb-2 flex items-center gap-2">
                                    <FaEye className="w-4 h-4 text-[#F57C00]" />
                                    Views
                                </label>
                                <input
                                    type="text"
                                    value={program.views}
                                    onChange={(e) => handleProgramChange(index, 'views', e.target.value)}
                                    className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                                    placeholder="e.g., 7.3K"
                                />
                            </div>

                            {/* Interest */}
                            <div>
                                <label className="block text-sm font-medium text-[#0B3C5D] mb-2 flex items-center gap-2">
                                    <FaHeart className="w-4 h-4 text-[#F57C00]" />
                                    Interest
                                </label>
                                <input
                                    type="text"
                                    value={program.interest}
                                    onChange={(e) => handleProgramChange(index, 'interest', e.target.value)}
                                    className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                                    placeholder="e.g., 1188"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            <button
                type="button"
                onClick={addProgram}
                className="w-full px-5 py-3 bg-[#F57C00] text-white rounded-lg hover:bg-[#E67300] transition-colors flex items-center justify-center gap-2 font-medium shadow-md hover:shadow-lg"
            >
                <FaPlus className="w-4 h-4" /> Add Program
            </button>
        </div>
    );
};

export default ProgramsForm;
