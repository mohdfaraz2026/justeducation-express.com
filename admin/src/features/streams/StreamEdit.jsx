import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaSave, FaPlus, FaTrash, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import apiClient from '../../services/api';

const StreamEdit = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isNew = id === 'new';

    const [loading, setLoading] = useState(!isNew);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        id: '',
        name: '',
        description: '',
        color: 'from-blue-600 to-cyan-600',
        image: '',
        icon: '🎓',
        subStreams: []
    });

    // Track which course is expanded (to show specialisations)
    const [expandedCourse, setExpandedCourse] = useState(null);

    // Form for adding new course
    const [courseForm, setCourseForm] = useState({
        name: '',
        code: '',
        duration: '',
        description: ''
    });

    // Form for adding new specialisation
    const [specForm, setSpecForm] = useState({
        name: '',
        code: ''
    });

    // Prevent double-click adding (useRef to avoid re-render issues)
    const isAddingRef = useRef(false);

    useEffect(() => {
        if (!isNew) {
            fetchStream();
        }
    }, [id]);

    const fetchStream = async () => {
        try {
            setLoading(true);
            const response = await apiClient.get(`/streams/${id}`);
            if (response.data.success) {
                setFormData(response.data.data);
            } else {
                alert('Stream not found');
                navigate('/admin/streams');
            }
        } catch (error) {
            console.error('Error fetching stream:', error);
            alert('Failed to load stream');
            navigate('/admin/streams');
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // ===== COURSE HANDLERS =====
    const handleCourseChange = (e) => {
        const { name, value } = e.target;
        setCourseForm(prev => ({ ...prev, [name]: value }));
    };

    const handleAddCourse = () => {
        if (!courseForm.name.trim()) return;

        const nameToAdd = courseForm.name.trim();
        const codeToAdd = courseForm.code?.trim() || '';
        const durationToAdd = courseForm.duration?.trim() || '';
        const descToAdd = courseForm.description?.trim() || '';

        setFormData(prev => {
            // Check for duplicate INSIDE callback - this is key for StrictMode
            const exists = prev.subStreams.some(
                c => c.name.toLowerCase() === nameToAdd.toLowerCase()
            );
            if (exists) {
                return prev; // Return unchanged state
            }

            return {
                ...prev,
                subStreams: [...prev.subStreams, {
                    name: nameToAdd,
                    code: codeToAdd,
                    duration: durationToAdd,
                    description: descToAdd,
                    _id: `temp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                    specialisations: []
                }]
            };
        });
        setCourseForm({ name: '', code: '', duration: '', description: '' });
    };

    const handleRemoveCourse = (index) => {
        if (window.confirm('Delete this course and all its specialisations?')) {
            setFormData(prev => ({
                ...prev,
                subStreams: prev.subStreams.filter((_, i) => i !== index)
            }));
        }
    };

    // ===== SPECIALISATION HANDLERS =====
    const handleSpecChange = (e) => {
        const { name, value } = e.target;
        setSpecForm(prev => ({ ...prev, [name]: value }));
    };

    const handleAddSpecialisation = (courseIndex) => {
        if (!specForm.name.trim()) return;

        const nameToAdd = specForm.name.trim();
        const codeToAdd = specForm.code?.trim() || '';

        setFormData(prev => {
            const course = prev.subStreams[courseIndex];
            if (!course) return prev;

            // Check for duplicate INSIDE callback - this is key for StrictMode
            const exists = (course.specialisations || []).some(
                s => s.name.toLowerCase() === nameToAdd.toLowerCase()
            );
            if (exists) {
                return prev; // Return unchanged state
            }

            // Create new specialisation with unique ID
            const newSpec = {
                name: nameToAdd,
                code: codeToAdd,
                _id: `temp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
            };

            // Immutably update
            const updatedSubStreams = [...prev.subStreams];
            updatedSubStreams[courseIndex] = {
                ...course,
                specialisations: [...(course.specialisations || []), newSpec]
            };

            return { ...prev, subStreams: updatedSubStreams };
        });
        setSpecForm({ name: '', code: '' });
    };

    const handleRemoveSpecialisation = (courseIndex, specIndex) => {
        setFormData(prev => {
            const updated = { ...prev };
            const course = { ...updated.subStreams[courseIndex] };
            course.specialisations = course.specialisations.filter((_, i) => i !== specIndex);
            updated.subStreams[courseIndex] = course;
            return updated;
        });
    };

    // ===== SAVE =====
    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);

        try {
            // Clean the data - remove temporary _id fields that MongoDB can't cast
            const cleanData = {
                ...formData,
                subStreams: formData.subStreams.map(course => {
                    const cleanCourse = { ...course };
                    // Remove _id if it's a temp ID (numeric string)
                    if (cleanCourse._id && !/^[a-f\d]{24}$/i.test(cleanCourse._id)) {
                        delete cleanCourse._id;
                    }
                    // Clean specialisations
                    if (cleanCourse.specialisations) {
                        cleanCourse.specialisations = cleanCourse.specialisations.map(spec => {
                            const cleanSpec = { name: spec.name, code: spec.code };
                            // Only keep valid MongoDB ObjectIds
                            if (spec._id && /^[a-f\d]{24}$/i.test(spec._id)) {
                                cleanSpec._id = spec._id;
                            }
                            return cleanSpec;
                        });
                    }
                    return cleanCourse;
                })
            };

            let response;
            if (isNew) {
                response = await apiClient.post('/streams/admin/create', cleanData);
            } else {
                response = await apiClient.put(`/streams/admin/${formData.id}`, cleanData);
            }

            if (response.data.success) {
                alert(isNew ? 'Stream created!' : 'Stream updated!');
                navigate('/admin/streams');
            } else {
                alert(`Error: ${response.data.message}`);
            }
        } catch (error) {
            console.error('Error saving stream:', error);
            alert(error.response?.data?.message || 'Failed to save stream');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                    <button
                        onClick={() => navigate('/admin/streams')}
                        className="p-2 hover:bg-gray-200 rounded-lg transition"
                    >
                        <FaArrowLeft className="text-xl text-gray-600" />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            {isNew ? 'Add New Stream' : `Edit: ${formData.name}`}
                        </h1>
                        <p className="text-gray-500">Configure stream details, courses, and specialisations</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Basic Info */}
                    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b">Basic Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Stream ID *</label>
                                <input
                                    type="text"
                                    name="id"
                                    value={formData.id}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                    placeholder="e.g., engineering"
                                    required
                                    disabled={!isNew}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Stream Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                    placeholder="e.g., Engineering"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Icon</label>
                                <input
                                    type="text"
                                    name="icon"
                                    value={formData.icon}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                    placeholder="🎓"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Color Gradient</label>
                                <input
                                    type="text"
                                    name="color"
                                    value={formData.color}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                    placeholder="from-blue-600 to-cyan-600"
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                    rows="2"
                                    placeholder="Enter stream description"
                                    required
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL *</label>
                                <input
                                    type="url"
                                    name="image"
                                    value={formData.image}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                    placeholder="https://example.com/image.png"
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    {/* Courses & Specialisations */}
                    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b">
                            Courses & Specialisations
                        </h2>

                        {/* Add Course Form */}
                        <div className="bg-gray-50 p-4 rounded-lg mb-4">
                            <h4 className="text-sm font-medium text-gray-700 mb-2">Add New Course</h4>
                            <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
                                <input
                                    type="text"
                                    name="name"
                                    value={courseForm.name}
                                    onChange={handleCourseChange}
                                    className="px-3 py-2 border rounded-lg"
                                    placeholder="Name (e.g., B.Tech)"
                                />
                                <input
                                    type="text"
                                    name="code"
                                    value={courseForm.code}
                                    onChange={handleCourseChange}
                                    className="px-3 py-2 border rounded-lg"
                                    placeholder="Code"
                                />
                                <input
                                    type="text"
                                    name="duration"
                                    value={courseForm.duration}
                                    onChange={handleCourseChange}
                                    className="px-3 py-2 border rounded-lg"
                                    placeholder="Duration"
                                />
                                <input
                                    type="text"
                                    name="description"
                                    value={courseForm.description}
                                    onChange={handleCourseChange}
                                    className="px-3 py-2 border rounded-lg"
                                    placeholder="Description"
                                />
                                <button
                                    type="button"
                                    onClick={handleAddCourse}
                                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center justify-center gap-2"
                                >
                                    <FaPlus /> Add
                                </button>
                            </div>
                        </div>

                        {/* Courses List */}
                        <div className="space-y-3">
                            {formData.subStreams.map((course, courseIndex) => (
                                <div key={course._id || courseIndex} className="border rounded-lg overflow-hidden">
                                    {/* Course Header */}
                                    <div
                                        className="bg-gray-100 p-3 flex items-center justify-between cursor-pointer"
                                        onClick={() => setExpandedCourse(expandedCourse === courseIndex ? null : courseIndex)}
                                    >
                                        <div className="flex items-center gap-3">
                                            {expandedCourse === courseIndex ? <FaChevronUp /> : <FaChevronDown />}
                                            <div>
                                                <span className="font-medium text-gray-800">{course.name}</span>
                                                <span className="text-gray-500 text-sm ml-2">
                                                    {course.code && `(${course.code})`} • {course.duration}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                                                {course.specialisations?.length || 0} specs
                                            </span>
                                            <button
                                                type="button"
                                                onClick={(e) => { e.stopPropagation(); handleRemoveCourse(courseIndex); }}
                                                className="text-red-600 hover:text-red-800 p-1"
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Specialisations (Expandable) */}
                                    {expandedCourse === courseIndex && (
                                        <div className="p-4 bg-white border-t">
                                            <h5 className="text-sm font-medium text-gray-700 mb-2">Specialisations</h5>

                                            {/* Add Specialisation Form */}
                                            <div className="flex gap-2 mb-3">
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={specForm.name}
                                                    onChange={handleSpecChange}
                                                    className="flex-1 px-3 py-2 border rounded-lg text-sm"
                                                    placeholder="Specialisation Name (e.g., Computer Science)"
                                                />
                                                <input
                                                    type="text"
                                                    name="code"
                                                    value={specForm.code}
                                                    onChange={handleSpecChange}
                                                    className="px-3 py-2 border rounded-lg text-sm w-32"
                                                    placeholder="Code"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => handleAddSpecialisation(courseIndex)}
                                                    className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 text-sm"
                                                >
                                                    <FaPlus />
                                                </button>
                                            </div>

                                            {/* Specialisation List */}
                                            <div className="space-y-1">
                                                {(course.specialisations || []).map((spec, specIndex) => (
                                                    <div
                                                        key={spec._id || specIndex}
                                                        className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded"
                                                    >
                                                        <span className="text-sm text-gray-700">
                                                            {spec.name} {spec.code && <span className="text-gray-400">({spec.code})</span>}
                                                        </span>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleRemoveSpecialisation(courseIndex, specIndex)}
                                                            className="text-red-500 hover:text-red-700 text-sm"
                                                        >
                                                            <FaTrash />
                                                        </button>
                                                    </div>
                                                ))}
                                                {(!course.specialisations || course.specialisations.length === 0) && (
                                                    <p className="text-gray-400 text-sm italic">No specialisations added</p>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                            {formData.subStreams.length === 0 && (
                                <p className="text-gray-400 text-center py-6">No courses added yet</p>
                            )}
                        </div>
                    </div>

                    {/* Save Button */}
                    <div className="flex justify-end gap-4">
                        <button
                            type="button"
                            onClick={() => navigate('/admin/streams')}
                            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={saving}
                            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center gap-2 disabled:opacity-50"
                        >
                            <FaSave /> {saving ? 'Saving...' : 'Save Stream'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default StreamEdit;
