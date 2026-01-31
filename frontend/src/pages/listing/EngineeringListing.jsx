import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { collegesAPI } from '../../services/api';
import CollegeListCard from './components/CollegeListCard';
import FilterSidebar from './components/FilterSidebar';

const EngineeringListing = () => {
    const { streamId } = useParams();
    const [colleges, setColleges] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filters, setFilters] = useState({
        stream: streamId || 'engineering',
        city: '',
        state: '',
        ownership: '',
        minFees: '',
        maxFees: '',
        minRating: '',
        specialization: ''
    });
    const [sortBy, setSortBy] = useState('rating');
    const [order, setOrder] = useState('desc');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalColleges, setTotalColleges] = useState(0);

    useEffect(() => {
        fetchColleges();
    }, [filters, sortBy, order, page]);

    const fetchColleges = async () => {
        try {
            setLoading(true);
            const params = {
                ...filters,
                sortBy,
                order,
                page,
                limit: 20
            };

            // Remove empty filters
            Object.keys(params).forEach(key => {
                if (params[key] === '') delete params[key];
            });

            const response = await collegesAPI.getAll(params);
            setColleges(response.data.data);
            setTotalPages(response.data.pages);
            setTotalColleges(response.data.total);
        } catch (err) {
            setError('Failed to load colleges');
            console.error('Error fetching colleges:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (newFilters) => {
        setFilters(prev => ({ ...prev, ...newFilters }));
        setPage(1); // Reset to first page when filters change
    };

    const handleSortChange = (e) => {
        const value = e.target.value;
        if (value === 'rating-desc') {
            setSortBy('rating');
            setOrder('desc');
        } else if (value === 'rating-asc') {
            setSortBy('rating');
            setOrder('asc');
        } else if (value === 'fees-asc') {
            setSortBy('fees.min');
            setOrder('asc');
        } else if (value === 'fees-desc') {
            setSortBy('fees.min');
            setOrder('desc');
        } else if (value === 'name-asc') {
            setSortBy('name');
            setOrder('asc');
        }
    };

    const clearFilters = () => {
        setFilters({
            stream: streamId || 'engineering',
            city: '',
            state: '',
            ownership: '',
            minFees: '',
            maxFees: '',
            minRating: '',
            specialization: ''
        });
        setPage(1);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header Section */}
            <div className="bg-gradient-to-br from-[#0B3C5D] to-[#0F4D73] py-8">
                <div className="container mx-auto px-4 max-w-7xl">
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                        Best BTech Colleges in India 2026
                    </h1>
                    <p className="text-blue-100">
                        Ranking, Fees, Courses, Admission, Placements, Cutoff
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 max-w-7xl py-6">
                <div className="flex gap-6">
                    {/* Filter Sidebar */}
                    <FilterSidebar
                        filters={filters}
                        onFilterChange={handleFilterChange}
                        onClearFilters={clearFilters}
                    />

                    {/* Main Content */}
                    <div className="flex-1">
                        {/* Results Header */}
                        <div className="bg-white rounded-lg shadow-sm p-4 mb-4 flex justify-between items-center">
                            <div>
                                <h2 className="text-lg font-semibold text-gray-800">
                                    {totalColleges} Results
                                </h2>
                                <p className="text-sm text-gray-600">
                                    Best BTech Colleges in India 2026
                                </p>
                            </div>

                            {/* Sort Dropdown */}
                            <div className="flex items-center gap-2">
                                <label className="text-sm text-gray-600">Sort By:</label>
                                <select
                                    value={`${sortBy}-${order}`}
                                    onChange={handleSortChange}
                                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                >
                                    <option value="rating-desc">Overall Rating</option>
                                    <option value="fees-asc">Fees (Low to High)</option>
                                    <option value="fees-desc">Fees (High to Low)</option>
                                    <option value="name-asc">Name (A-Z)</option>
                                </select>
                            </div>
                        </div>

                        {/* Loading State */}
                        {loading && (
                            <div className="text-center py-12">
                                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#F57C00]"></div>
                                <p className="mt-4 text-gray-600">Loading colleges...</p>
                            </div>
                        )}

                        {/* Error State */}
                        {error && (
                            <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                                <p className="text-red-600">{error}</p>
                                <button
                                    onClick={fetchColleges}
                                    className="mt-4 px-4 py-2 bg-[#F57C00] text-white rounded-lg hover:bg-[#E67300] transition-colors"
                                >
                                    Try Again
                                </button>
                            </div>
                        )}

                        {/* College List */}
                        {!loading && !error && (
                            <>
                                <div className="space-y-4">
                                    {colleges.map((college) => (
                                        <CollegeListCard key={college._id} college={college} />
                                    ))}
                                </div>

                                {/* No Results */}
                                {colleges.length === 0 && (
                                    <div className="text-center py-12 bg-white rounded-lg">
                                        <p className="text-gray-600 mb-4">No colleges found matching your criteria</p>
                                        <button
                                            onClick={clearFilters}
                                            className="px-4 py-2 bg-[#F57C00] text-white rounded-lg hover:bg-[#E67300] transition-colors"
                                        >
                                            Clear Filters
                                        </button>
                                    </div>
                                )}

                                {/* Pagination */}
                                {totalPages > 1 && (
                                    <div className="mt-6 flex justify-center gap-2">
                                        <button
                                            onClick={() => setPage(p => Math.max(1, p - 1))}
                                            disabled={page === 1}
                                            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Previous
                                        </button>

                                        <span className="px-4 py-2 text-gray-700">
                                            Page {page} of {totalPages}
                                        </span>

                                        <button
                                            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                            disabled={page === totalPages}
                                            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Next
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EngineeringListing;
