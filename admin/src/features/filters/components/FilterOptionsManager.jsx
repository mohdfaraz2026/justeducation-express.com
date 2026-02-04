import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaPlus, FaTrash, FaEdit, FaSave, FaTimes, FaArrowLeft, FaSync } from 'react-icons/fa';
import axios from 'axios';

const FilterOptionsManager = () => {
    const { filterId } = useParams();
    const navigate = useNavigate();
    const [filterConfig, setFilterConfig] = useState(null);
    const [options, setOptions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [syncing, setSyncing] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingOption, setEditingOption] = useState(null);
    const [formData, setFormData] = useState({
        value: '',
        label: '',
        parentValue: '',
        order: 0,
        metadata: {}
    });

    useEffect(() => {
        console.log('FilterOptionsManager mounted for filterId:', filterId);
        fetchFilterConfig();
    }, [filterId]);

    useEffect(() => {
        console.log('filterConfig updated:', filterConfig);
        if (filterConfig) {
            fetchOptions();
        }
    }, [filterConfig]);

    const fetchFilterConfig = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            console.log('Fetching filter config for ID:', filterId);
            const response = await axios.get(`${import.meta.env.VITE_API_URL}/filters/config/${filterId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            console.log('Filter config loaded:', response.data.data);
            setFilterConfig(response.data.data);
        } catch (error) {
            console.error('Error fetching filter config:', error);
        }
    };

    const fetchOptions = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('adminToken');
            console.log('Fetching options for filterId:', filterConfig.filterId);
            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/filters/${filterConfig.filterId}/options`,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            console.log('Options loaded:', response.data.data?.length, 'options');
            setOptions(response.data.data);
        } catch (error) {
            console.error('Error fetching options:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('adminToken');

            if (editingOption) {
                await axios.put(
                    `${import.meta.env.VITE_API_URL}/filters/options/${editingOption._id}`,
                    formData,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
            } else {
                await axios.post(
                    `${import.meta.env.VITE_API_URL}/filters/${filterConfig.filterId}/options`,
                    formData,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
            }

            setShowForm(false);
            setEditingOption(null);
            setFormData({ value: '', label: '', parentValue: '', order: 0, metadata: {} });
            fetchOptions();
        } catch (error) {
            console.error('Error saving option:', error);
        }
    };

    const deleteOption = async (optionId) => {
        if (!window.confirm('Are you sure you want to delete this option?')) {
            return;
        }

        try {
            const token = localStorage.getItem('adminToken');
            await axios.delete(`${import.meta.env.VITE_API_URL}/filters/options/${optionId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchOptions();
        } catch (error) {
            console.error('Error deleting option:', error);
        }
    };

    const startEdit = (option) => {
        setEditingOption(option);
        setFormData({
            value: option.value,
            label: option.label,
            parentValue: option.parentValue || '',
            order: option.order,
            metadata: option.metadata || {}
        });
        setShowForm(true);
    };

    // Sync courses from streams
    const handleSyncCourses = async () => {
        if (!window.confirm('This will replace all course options with courses from streams. Continue?')) {
            return;
        }

        try {
            setSyncing(true);
            const token = localStorage.getItem('adminToken');
            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/filters/sync-courses`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );

            alert(response.data.message);
            fetchOptions();
        } catch (error) {
            console.error('Error syncing courses:', error);
            alert('Failed to sync courses: ' + (error.response?.data?.message || error.message));
        } finally {
            setSyncing(false);
        }
    };

    // Group options by stream (for courses filter)
    const groupOptionsByStream = () => {
        if (filterId !== 'courses') return null;

        const grouped = {};
        options.forEach(option => {
            const streamName = option.metadata?.streamName || 'Other';
            if (!grouped[streamName]) {
                grouped[streamName] = [];
            }
            grouped[streamName].push(option);
        });

        return grouped;
    };

    if (!filterConfig) {
        return <div className="p-6">Loading...</div>;
    }

    const streamGrouped = groupOptionsByStream();

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="mb-6">
                <button
                    onClick={() => navigate('/admin/filters')}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-4"
                >
                    <FaArrowLeft /> Back to Filters
                </button>
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">{filterConfig.displayName}</h1>
                        <p className="text-gray-600 mt-1">Manage filter options</p>
                    </div>
                    <div className="flex gap-3">
                        {filterId === 'courses' && (
                            <button
                                onClick={handleSyncCourses}
                                disabled={syncing}
                                className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <FaSync className={syncing ? 'animate-spin' : ''} />
                                {syncing ? 'Syncing...' : 'Sync from Streams'}
                            </button>
                        )}
                        <button
                            onClick={() => {
                                setEditingOption(null);
                                setFormData({ value: '', label: '', parentValue: '', order: options.length, metadata: {} });
                                setShowForm(true);
                            }}
                            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-md"
                        >
                            <FaPlus /> Add Option
                        </button>
                    </div>
                </div>
            </div>

            {/* Form Modal */}
            {showForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-gray-800">
                                {editingOption ? 'Edit Option' : 'Add New Option'}
                            </h3>
                            <button
                                onClick={() => {
                                    setShowForm(false);
                                    setEditingOption(null);
                                }}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Value *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.value}
                                    onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Technical value (e.g., 'Private')"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Label *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.label}
                                    onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Display label (e.g., 'Private')"
                                />
                            </div>

                            {/* Add other form fields here... */}

                            <div className="flex gap-2 pt-4">
                                <button
                                    type="submit"
                                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                                >
                                    <FaSave /> {editingOption ? 'Update' : 'Create'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowForm(false);
                                        setEditingOption(null);
                                    }}
                                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Options List */}
            <div className="bg-white rounded-lg shadow-md">
                <div className="p-4 border-b border-gray-200">
                    <h3 className="font-semibold text-gray-800">
                        Options ({options.length})
                        {filterId === 'courses' && streamGrouped && (
                            <span className="text-sm text-gray-500 ml-2">
                                • Grouped by Stream
                            </span>
                        )}
                    </h3>
                </div>

                {loading ? (
                    <div className="p-8 text-center text-gray-500">Loading options...</div>
                ) : options.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                        No options added yet. Click "Add Option" or "Sync from Streams" to create options.
                    </div>
                ) : streamGrouped ? (
                    /* Stream-grouped display for courses */
                    <div className="divide-y divide-gray-100">
                        {Object.entries(streamGrouped).map(([streamName, streamOptions]) => (
                            <div key={streamName} className="p-4">
                                {/* Stream Header */}
                                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-3 rounded-lg mb-3">
                                    <h4 className="font-semibold text-blue-900 flex items-center gap-2">
                                        <span className="text-2xl">🎓</span>
                                        {streamName}
                                        <span className="text-sm font-normal text-blue-700 ml-2">
                                            ({streamOptions.length} courses)
                                        </span>
                                    </h4>
                                </div>

                                {/* Courses in this stream */}
                                <div className="space-y-2 pl-6">
                                    {streamOptions.map((option, idx) => (
                                        <div
                                            key={option._id}
                                            className="flex items-center justify-between p-3 hover:bg-blue-50 rounded-lg border border-gray-200 transition-colors"
                                        >
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-xs font-mono text-gray-400">#{idx + 1}</span>
                                                    <span className="font-semibold text-gray-800">{option.value}</span>
                                                </div>
                                                <div className="text-sm text-gray-600 mt-1 ml-8">
                                                    <span className="bg-gray-100 px-2 py-0.5 rounded">{option.label}</span>
                                                    {option.metadata?.courseCode && (
                                                        <span className="ml-3 text-blue-600">• {option.metadata.courseCode}</span>
                                                    )}
                                                    {option.metadata?.duration && (
                                                        <span className="ml-3 text-green-600">• {option.metadata.duration}</span>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => startEdit(option)}
                                                    className="p-2 bg-yellow-50 text-yellow-600 rounded hover:bg-yellow-100 transition-colors"
                                                >
                                                    <FaEdit />
                                                </button>
                                                <button
                                                    onClick={() => deleteOption(option._id)}
                                                    className="p-2 bg-red-50 text-red-600 rounded hover:bg-red-100 transition-colors"
                                                >
                                                    <FaTrash />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    /* Regular flat list for non-course filters */
                    <div className="divide-y divide-gray-200">
                        {options.map((option, index) => (
                            <div key={option._id} className="p-4 hover:bg-gray-50 transition-colors">
                                <div className="flex items-center justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-mono text-gray-500">#{index + 1}</span>
                                            <span className="font-semibold text-gray-800">{option.label}</span>
                                        </div>
                                        <div className="text-sm text-gray-500 mt-1">
                                            Value: <span className="font-mono bg-gray-100 px-2 py-0.5 rounded">{option.value}</span>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => startEdit(option)}
                                            className="p-2 bg-yellow-50 text-yellow-600 rounded hover:bg-yellow-100 transition-colors"
                                        >
                                            <FaEdit />
                                        </button>
                                        <button
                                            onClick={() => deleteOption(option._id)}
                                            className="p-2 bg-red-50 text-red-600 rounded hover:bg-red-100 transition-colors"
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default FilterOptionsManager;
