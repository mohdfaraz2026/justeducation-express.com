import { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaTimes, FaStream } from 'react-icons/fa';

const StreamManagement = () => {
    const [streams, setStreams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingStream, setEditingStream] = useState(null);
    const [formData, setFormData] = useState({
        id: '',
        name: '',
        description: '',
        color: 'from-blue-600 to-cyan-600',
        icon: '🎓',
        image: '',
        subStreams: []
    });
    const [subStreamForm, setSubStreamForm] = useState({
        name: '',
        code: '',
        duration: '',
        description: ''
    });

    useEffect(() => {
        fetchStreams();
    }, []);

    const fetchStreams = async () => {
        try {
            setLoading(true);
            const response = await fetch('http://localhost:5000/api/streams');
            const data = await response.json();
            setStreams(data.data);
        } catch (error) {
            console.error('Error fetching streams:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (stream = null) => {
        if (stream) {
            setEditingStream(stream);
            setFormData({
                id: stream.id,
                name: stream.name,
                description: stream.description,
                color: stream.color,
                icon: stream.icon,
                image: stream.image,
                subStreams: stream.subStreams || []
            });
        } else {
            setEditingStream(null);
            setFormData({
                id: '',
                name: '',
                description: '',
                color: 'from-blue-600 to-cyan-600',
                icon: '🎓',
                image: '',
                subStreams: []
            });
        }
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditingStream(null);
        setSubStreamForm({ name: '', code: '', duration: '', description: '' });
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubStreamChange = (e) => {
        const { name, value } = e.target;
        setSubStreamForm(prev => ({ ...prev, [name]: value }));
    };

    const handleAddSubStream = () => {
        if (subStreamForm.name) {
            setFormData(prev => ({
                ...prev,
                subStreams: [...prev.subStreams, { ...subStreamForm, _id: Date.now().toString() }]
            }));
            setSubStreamForm({ name: '', code: '', duration: '', description: '' });
        }
    };

    const handleRemoveSubStream = (index) => {
        setFormData(prev => ({
            ...prev,
            subStreams: prev.subStreams.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const url = editingStream
                ? `http://localhost:5000/api/streams/admin/${editingStream.id}`
                : 'http://localhost:5000/api/streams/admin/create';

            const method = editingStream ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    ...formData,
                    totalColleges: editingStream?.totalColleges || 0
                })
            });

            if (response.ok) {
                alert(editingStream ? 'Stream updated successfully!' : 'Stream created successfully!');
                handleCloseModal();
                fetchStreams();
            } else {
                const error = await response.json();
                alert(`Error: ${error.message}`);
            }
        } catch (error) {
            console.error('Error saving stream:', error);
            alert('Failed to save stream');
        }
    };

    const handleDeleteStream = async (streamId) => {
        if (window.confirm('Are you sure you want to delete this stream?')) {
            try {
                const response = await fetch(`http://localhost:5000/api/streams/admin/${streamId}`, {
                    method: 'DELETE'
                });

                if (response.ok) {
                    alert('Stream deleted successfully!');
                    fetchStreams();
                } else {
                    alert('Failed to delete stream');
                }
            } catch (error) {
                console.error('Error deleting stream:', error);
                alert('Failed to delete stream');
            }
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
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6 border-l-4 border-blue-600">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <FaStream className="text-3xl text-blue-600" />
                            <div>
                                <h1 className="text-2xl font-bold text-gray-800">Stream Management</h1>
                                <p className="text-gray-600">Manage educational streams and their sub-streams</p>
                            </div>
                        </div>
                        <button
                            onClick={() => handleOpenModal()}
                            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition flex items-center gap-2 font-semibold shadow-sm"
                        >
                            <FaPlus /> Add New Stream
                        </button>
                    </div>
                </div>

                {/* Streams Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {streams.map(stream => (
                        <div key={stream._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition border border-gray-200">
                            <div className="bg-gray-50 border-l-4 border-blue-600 p-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="text-3xl">{stream.icon}</span>
                                        <h3 className="text-xl font-bold text-gray-800">{stream.name}</h3>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleOpenModal(stream)}
                                            className="bg-blue-100 hover:bg-blue-200 text-blue-600 p-2 rounded transition"
                                        >
                                            <FaEdit />
                                        </button>
                                        <button
                                            onClick={() => handleDeleteStream(stream.id)}
                                            className="bg-red-100 hover:bg-red-200 text-red-600 p-2 rounded transition"
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4">
                                <p className="text-gray-600 text-sm mb-3">{stream.description}</p>
                                <div className="flex items-center justify-between text-sm mb-3 pb-3 border-b">
                                    <span className="text-gray-500">Total Colleges:</span>
                                    <span className="font-semibold text-gray-800">{stream.totalColleges}</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-700 mb-2 flex items-center justify-between">
                                        <span>Sub-Streams</span>
                                        <span className="text-xs bg-gray-100 px-2 py-1 rounded">{stream.subStreams?.length || 0}</span>
                                    </h4>
                                    <div className="space-y-1 max-h-40 overflow-y-auto">
                                        {stream.subStreams?.map((sub, index) => (
                                            <div key={index} className="text-sm bg-gray-50 p-2 rounded border border-gray-100">
                                                <div className="font-medium text-gray-800">{sub.name}</div>
                                                <div className="text-gray-500 text-xs">{sub.duration}</div>
                                            </div>
                                        )) || <p className="text-gray-400 text-sm">No sub-streams</p>}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Modal */}
                {showModal && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                        <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                            <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between">
                                <h2 className="text-2xl font-bold text-gray-800">
                                    {editingStream ? 'Edit Stream' : 'Add New Stream'}
                                </h2>
                                <button
                                    onClick={handleCloseModal}
                                    className="text-gray-500 hover:text-gray-700 text-2xl"
                                >
                                    <FaTimes />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="p-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Stream ID *
                                        </label>
                                        <input
                                            type="text"
                                            name="id"
                                            value={formData.id}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                            placeholder="e.g., engineering"
                                            required
                                            disabled={editingStream}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Stream Name *
                                        </label>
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
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Icon (Emoji)
                                        </label>
                                        <input
                                            type="text"
                                            name="icon"
                                            value={formData.icon}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                            placeholder="⚙️"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Color Gradient
                                        </label>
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
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Description *
                                        </label>
                                        <textarea
                                            name="description"
                                            value={formData.description}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                            rows="3"
                                            placeholder="Enter stream description"
                                            required
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Image URL *
                                        </label>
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

                                {/* Sub-Streams Section */}
                                <div className="border-t pt-6">
                                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Sub-Streams / Courses</h3>

                                    {/* Add Sub-Stream Form */}
                                    <div className="bg-gray-50 p-4 rounded-lg mb-4">
                                        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-3">
                                            <input
                                                type="text"
                                                name="name"
                                                value={subStreamForm.name}
                                                onChange={handleSubStreamChange}
                                                className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                                placeholder="Name (e.g., BE/B.Tech)"
                                            />
                                            <input
                                                type="text"
                                                name="code"
                                                value={subStreamForm.code}
                                                onChange={handleSubStreamChange}
                                                className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                                placeholder="Code (e.g., BTECH)"
                                            />
                                            <input
                                                type="text"
                                                name="duration"
                                                value={subStreamForm.duration}
                                                onChange={handleSubStreamChange}
                                                className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                                placeholder="Duration (e.g., 4 Years)"
                                            />
                                            <button
                                                type="button"
                                                onClick={handleAddSubStream}
                                                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition flex items-center justify-center gap-2"
                                            >
                                                <FaPlus /> Add
                                            </button>
                                        </div>
                                    </div>

                                    {/* Sub-Streams List */}
                                    <div className="space-y-2">
                                        {formData.subStreams.map((sub, index) => (
                                            <div key={index} className="flex items-center justify-between bg-white border p-3 rounded-lg">
                                                <div className="flex-1">
                                                    <div className="font-medium text-gray-800">{sub.name}</div>
                                                    <div className="text-sm text-gray-500">
                                                        {sub.code && `Code: ${sub.code}`} {sub.duration && `• Duration: ${sub.duration}`}
                                                    </div>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => handleRemoveSubStream(index)}
                                                    className="text-red-600 hover:text-red-800 p-2"
                                                >
                                                    <FaTrash />
                                                </button>
                                            </div>
                                        ))}
                                        {formData.subStreams.length === 0 && (
                                            <p className="text-gray-400 text-center py-4">No sub-streams added yet</p>
                                        )}
                                    </div>
                                </div>

                                {/* Form Actions */}
                                <div className="flex gap-4 mt-6 pt-6 border-t">
                                    <button
                                        type="button"
                                        onClick={handleCloseModal}
                                        className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition font-semibold"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
                                    >
                                        {editingStream ? 'Update Stream' : 'Create Stream'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StreamManagement;
