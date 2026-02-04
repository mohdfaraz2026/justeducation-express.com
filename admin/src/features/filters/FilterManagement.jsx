import { useState, useEffect } from 'react';
import { FaPlus, FaTimes, FaEdit, FaTrash, FaToggleOn, FaToggleOff, FaCog } from 'react-icons/fa';
import axios from 'axios';

const FilterManagement = () => {
    const [filters, setFilters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingFilter, setEditingFilter] = useState(null);
    const [formData, setFormData] = useState({
        filterId: '',
        displayName: '',
        type: 'checkbox',
        collegeField: '',
        order: 0,
        isActive: true,
        showSearch: false
    });

    useEffect(() => {
        fetchFilters();
    }, []);

    const fetchFilters = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('adminToken');
            const response = await axios.get(`${import.meta.env.VITE_API_URL}/filters/config`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setFilters(response.data.data);
        } catch (error) {
            console.error('Error fetching filters:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('adminToken');

            // Prepare data with 'name' field (required by model)
            const submitData = {
                ...formData,
                name: formData.displayName // Use displayName as name
            };

            if (editingFilter) {
                await axios.put(
                    `${import.meta.env.VITE_API_URL}/filters/config/${editingFilter._id}`,
                    submitData,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
            } else {
                await axios.post(
                    `${import.meta.env.VITE_API_URL}/filters/config`,
                    submitData,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
            }

            setShowForm(false);
            setEditingFilter(null);
            setFormData({
                filterId: '',
                displayName: '',
                type: 'checkbox',
                collegeField: '',
                order: 0,
                isActive: true,
                showSearch: false
            });
            fetchFilters();
        } catch (error) {
            console.error('Error saving filter:', error);
            alert('Error saving filter: ' + error.response?.data?.message || error.message);
        }
    };

    const toggleFilterStatus = async (filterId) => {
        try {
            const token = localStorage.getItem('adminToken');
            await axios.put(
                `${import.meta.env.VITE_API_URL}/filters/config/${filterId}/toggle`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );
            fetchFilters();
        } catch (error) {
            console.error('Error toggling filter:', error);
        }
    };

    const deleteFilter = async (filterId) => {
        if (!window.confirm('Are you sure you want to delete this filter and all its options?')) {
            return;
        }

        try {
            const token = localStorage.getItem('adminToken');
            await axios.delete(`${import.meta.env.VITE_API_URL}/filters/config/${filterId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchFilters();
        } catch (error) {
            console.error('Error deleting filter:', error);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-xl text-gray-600">Loading filters...</div>
            </div>
        );
    }

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="mb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Filter Management</h1>
                    <p className="text-gray-600 mt-1">Configure and manage dynamic filters for college search</p>
                </div>
                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-md"
                >
                    <FaPlus /> Add New Filter
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                    <div className="text-sm text-gray-600 mb-1">Total Filters</div>
                    <div className="text-3xl font-bold text-gray-800">{filters.length}</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                    <div className="text-sm text-gray-600 mb-1">Active Filters</div>
                    <div className="text-3xl font-bold text-green-600">
                        {filters.filter(f => f.isActive).length}
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                    <div className="text-sm text-gray-600 mb-1">Inactive Filters</div>
                    <div className="text-3xl font-bold text-gray-400">
                        {filters.filter(f => !f.isActive).length}
                    </div>
                </div>
            </div>

            {/* Form Modal */}
            {showForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-gray-800">
                                {editingFilter ? 'Edit Filter' : 'Create New Filter'}
                            </h3>
                            <button
                                onClick={() => {
                                    setShowForm(false);
                                    setEditingFilter(null);
                                }}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Filter ID * (Technical name, lowercase, no spaces)
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.filterId}
                                        onChange={(e) => setFormData({ ...formData, filterId: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="e.g., courseLevel"
                                        pattern="[a-z][a-zA-Z]*"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Display Name *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.displayName}
                                        onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="e.g., Course Level"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Filter Type *
                                    </label>
                                    <select
                                        required
                                        value={formData.type}
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="checkbox">Checkbox (Multi-select)</option>
                                        <option value="radio">Radio (Single-select)</option>
                                        <option value="text">Text Input</option>
                                        <option value="range">Range</option>
                                        <option value="select">Dropdown Select</option>
                                        <option value="multi-select">Multi-Select Dropdown</option>
                                        <option value="nested">Nested (Parent-Child)</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        College Field * (Database field name)
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.collegeField}
                                        onChange={(e) => setFormData({ ...formData, collegeField: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="e.g., courseLevel"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Order (Display order)
                                    </label>
                                    <input
                                        type="number"
                                        value={formData.order}
                                        onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Active Status
                                    </label>
                                    <select
                                        value={formData.isActive}
                                        onChange={(e) => setFormData({ ...formData, isActive: e.target.value === 'true' })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="true">Active</option>
                                        <option value="false">Inactive</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={formData.showSearch}
                                        onChange={(e) => setFormData({ ...formData, showSearch: e.target.checked })}
                                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                    />
                                    <span className="text-sm font-medium text-gray-700">
                                        Show search box for this filter
                                    </span>
                                </label>
                                <p className="text-xs text-gray-500 ml-6 mt-1">
                                    Enable this to add a search input above the filter options (useful for filters with many options)
                                </p>
                            </div>

                            <div className="flex gap-2 pt-4">
                                <button
                                    type="submit"
                                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                                >
                                    {editingFilter ? 'Update Filter' : 'Create Filter'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowForm(false);
                                        setEditingFilter(null);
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

            {/* Filters Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filters.map((filter) => (
                    <div
                        key={filter._id}
                        className={`bg-white rounded-lg shadow-md border-2 p-5 transition-all hover:shadow-lg ${filter.isActive ? 'border-green-200' : 'border-gray-200 opacity-70'
                            }`}
                    >
                        {/* Filter Header */}
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <h3 className="font-bold text-gray-800">{filter.displayName}</h3>
                                <p className="text-xs text-gray-500">{filter.filterId}</p>
                            </div>
                            <button
                                onClick={() => toggleFilterStatus(filter._id)}
                                className="p-1 hover:bg-gray-100 rounded"
                            >
                                {filter.isActive ? (
                                    <FaToggleOn className="text-2xl text-green-600" />
                                ) : (
                                    <FaToggleOff className="text-2xl text-gray-400" />
                                )}
                            </button>
                        </div>

                        {/* Filter Details */}
                        <div className="space-y-2 text-sm text-gray-600 mb-4">
                            <div className="flex justify-between">
                                <span className="font-medium">Type:</span>
                                <span className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded text-xs font-medium">
                                    {filter.type}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-medium">Order:</span>
                                <span className="text-gray-800">{filter.order}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-medium">Field:</span>
                                <span className="text-xs bg-gray-100 px-2 py-0.5 rounded">{filter.collegeField}</span>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2 pt-4 border-t border-gray-100">
                            <button
                                onClick={() => window.location.href = `/admin/filters/${filter.filterId}/options`}
                                className="flex-1 flex items-center justify-center gap-2 bg-blue-50 text-blue-600 px-3 py-2 rounded hover:bg-blue-100 transition-colors text-sm font-medium"
                            >
                                <FaCog className="text-xs" /> Manage Options
                            </button>
                            <button
                                onClick={() => {
                                    setEditingFilter(filter);
                                    setFormData({
                                        filterId: filter.filterId,
                                        displayName: filter.displayName,
                                        type: filter.type,
                                        collegeField: filter.collegeField,
                                        order: filter.order,
                                        isActive: filter.isActive,
                                        showSearch: filter.showSearch || false
                                    });
                                    setShowForm(true);
                                }}
                                className="p-2 bg-yellow-50 text-yellow-600 rounded hover:bg-yellow-100 transition-colors"
                            >
                                <FaEdit />
                            </button>
                            <button
                                onClick={() => deleteFilter(filter._id)}
                                className="p-2 bg-red-50 text-red-600 rounded hover:bg-red-100 transition-colors"
                            >
                                <FaTrash />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Empty State */}
            {filters.length === 0 && (
                <div className="text-center py-12 bg-white rounded-lg shadow-md">
                    <p className="text-gray-500 text-lg">No filters configured yet.</p>
                    <button
                        onClick={() => setShowForm(true)}
                        className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
                    >
                        Create your first filter
                    </button>
                </div>
            )}
        </div>
    );
};

export default FilterManagement;
