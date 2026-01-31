import React, { useState, useEffect } from 'react';
import { Search, Filter, Loader2, AlertCircle } from 'lucide-react';
import CollegeCard from '../components/CollegeCard';
import axios from 'axios';

const ViewColleges = () => {
    const [colleges, setColleges] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [total, setTotal] = useState(0);
    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState({
        ownership: '',
        stream: '',
        city: '',
        state: ''
    });

    const limit = 50;

    // Fetch colleges
    const fetchColleges = async (pageNum = 1, append = false) => {
        setLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('adminToken');
            const params = {
                page: pageNum,
                limit,
                search: searchTerm,
                ...filters
            };

            const response = await axios.get('http://localhost:5000/api/admin/colleges', {
                headers: { Authorization: `Bearer ${token}` },
                params
            });

            if (response.data.success) {
                const newColleges = response.data.data;
                setColleges(append ? [...colleges, ...newColleges] : newColleges);
                setTotal(response.data.total);
                setHasMore(response.data.hasMore);
                setPage(pageNum);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch colleges');
        } finally {
            setLoading(false);
        }
    };

    // Initial load
    useEffect(() => {
        fetchColleges(1, false);
    }, [searchTerm, filters]);

    // Load more handler
    const handleLoadMore = () => {
        if (!loading && hasMore) {
            fetchColleges(page + 1, true);
        }
    };

    // Search handler with debounce
    useEffect(() => {
        const timer = setTimeout(() => {
            if (searchTerm !== undefined) {
                setPage(1);
                fetchColleges(1, false);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [searchTerm]);

    // Filter change handler
    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
        setPage(1);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Header */}
            <div className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <h1 className="text-3xl font-bold text-[#0B3C5D]">
                        View All Colleges
                    </h1>
                    <p className="text-gray-600 mt-1">
                        Manage and browse all colleges in the system
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Search and Filters */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
                    {/* Search Bar */}
                    <div className="mb-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search by college name or city..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent"
                            />
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Ownership
                            </label>
                            <select
                                value={filters.ownership}
                                onChange={(e) => handleFilterChange('ownership', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                            >
                                <option value="">All</option>
                                <option value="Government">Government</option>
                                <option value="Private">Private</option>
                                <option value="Semi-Government">Semi-Government</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Stream
                            </label>
                            <input
                                type="text"
                                placeholder="e.g., Engineering"
                                value={filters.stream}
                                onChange={(e) => handleFilterChange('stream', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                City
                            </label>
                            <input
                                type="text"
                                placeholder="e.g., Mumbai"
                                value={filters.city}
                                onChange={(e) => handleFilterChange('city', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                State
                            </label>
                            <input
                                type="text"
                                placeholder="e.g., Maharashtra"
                                value={filters.state}
                                onChange={(e) => handleFilterChange('state', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                            />
                        </div>
                    </div>
                </div>

                {/* Results Count */}
                <div className="mb-6 flex items-center justify-between">
                    <p className="text-gray-700 font-semibold">
                        Showing <span className="text-[#F57C00]">{colleges.length}</span> of{' '}
                        <span className="text-[#F57C00]">{total.toLocaleString()}</span> colleges
                    </p>
                    {loading && page === 1 && (
                        <div className="flex items-center gap-2 text-gray-600">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span className="text-sm">Loading...</span>
                        </div>
                    )}
                </div>

                {/* Error Message */}
                {error && (
                    <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
                        <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                        <p className="text-red-700">{error}</p>
                    </div>
                )}

                {/* Colleges Grid */}
                {!loading && colleges.length === 0 ? (
                    <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-200">
                        <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-gray-700 mb-2">No colleges found</h3>
                        <p className="text-gray-500">Try adjusting your search or filters</p>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {colleges.map((college) => (
                                <CollegeCard key={college._id} college={college} />
                            ))}
                        </div>

                        {/* Load More Button */}
                        {hasMore && (
                            <div className="mt-8 text-center">
                                <button
                                    onClick={handleLoadMore}
                                    disabled={loading}
                                    className="px-8 py-3 bg-gradient-to-r from-[#F57C00] to-[#E67300] text-white font-semibold rounded-lg hover:from-[#E67300] hover:to-[#D66300] transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 mx-auto"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Loading...
                                        </>
                                    ) : (
                                        'Load More Colleges'
                                    )}
                                </button>
                                <p className="text-sm text-gray-500 mt-3">
                                    {total - colleges.length} more colleges available
                                </p>
                            </div>
                        )}

                        {!hasMore && colleges.length > 0 && (
                            <div className="mt-8 text-center">
                                <p className="text-gray-600 font-semibold">
                                    🎉 You've reached the end! All {total.toLocaleString()} colleges loaded.
                                </p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default ViewColleges;
