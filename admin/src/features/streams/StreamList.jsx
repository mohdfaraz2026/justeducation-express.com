import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlus, FaEdit, FaTrash, FaStream } from 'react-icons/fa';
import apiClient from '../../services/api';

const StreamList = () => {
    const navigate = useNavigate();
    const [streams, setStreams] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStreams();
    }, []);

    const fetchStreams = async () => {
        try {
            setLoading(true);
            const response = await apiClient.get('/streams');
            setStreams(response.data.data);
        } catch (error) {
            console.error('Error fetching streams:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteStream = async (streamId) => {
        if (window.confirm('Are you sure you want to delete this stream?')) {
            try {
                await apiClient.delete(`/streams/admin/${streamId}`);
                alert('Stream deleted successfully!');
                fetchStreams();
            } catch (error) {
                console.error('Error deleting stream:', error);
                alert(error.response?.data?.message || 'Failed to delete stream');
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
                                <p className="text-gray-600">Manage educational streams and their courses</p>
                            </div>
                        </div>
                        <button
                            onClick={() => navigate('/admin/streams/new')}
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
                                            onClick={() => navigate(`/admin/streams/${stream.id}`)}
                                            className="bg-blue-100 hover:bg-blue-200 text-blue-600 p-2 rounded transition"
                                            title="Edit Stream"
                                        >
                                            <FaEdit />
                                        </button>
                                        <button
                                            onClick={() => handleDeleteStream(stream.id)}
                                            className="bg-red-100 hover:bg-red-200 text-red-600 p-2 rounded transition"
                                            title="Delete Stream"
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
                                        <span>Courses</span>
                                        <span className="text-xs bg-gray-100 px-2 py-1 rounded">{stream.subStreams?.length || 0}</span>
                                    </h4>
                                    <div className="space-y-1 max-h-40 overflow-y-auto">
                                        {stream.subStreams?.map((sub, index) => (
                                            <div key={index} className="text-sm bg-gray-50 p-2 rounded border border-gray-100">
                                                <div className="font-medium text-gray-800">{sub.name}</div>
                                                <div className="text-gray-500 text-xs">
                                                    {sub.duration}
                                                    {sub.specialisations?.length > 0 && (
                                                        <span className="ml-2 text-blue-600">
                                                            • {sub.specialisations.length} specs
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        )) || <p className="text-gray-400 text-sm">No courses</p>}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default StreamList;
