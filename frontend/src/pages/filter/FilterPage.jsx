import { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import useFilters from './hooks/useFilters';
import DynamicFilterSidebar from './components/DynamicFilterSidebar';
import CollegeListCard from './components/CollegeListCard';
import SortControls from './components/SortControls';
import Pagination from './components/Pagination';

const FilterPage = () => {
    const { streamId, streamSlug: routeStreamSlug, courseSlug: routeCourseSlug } = useParams();
    const [searchParams] = useSearchParams();
    const { filters, sortBy, order, page, updateFilters, clearFilters, updateSort, setPage } = useFilters(streamId);

    const [colleges, setColleges] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null); // Changed from '' to null
    const [totalPages, setTotalPages] = useState(1);
    const [totalColleges, setTotalColleges] = useState(0);
    const [stream, setStream] = useState(null);
    const [filterOptions, setFilterOptions] = useState([]);

    // Manual URL parsing as fallback since React Router params aren't working
    const pathname = window.location.pathname;
    let streamSlug = routeStreamSlug;
    let courseSlug = routeCourseSlug;

    // Parse pathname manually: /engineering-colleges or /engineering-colleges/btech
    if (!streamSlug && pathname.includes('-colleges')) {
        const match = pathname.match(/\/([^\/]+)-colleges(?:\/([^\/]+))?/);
        if (match) {
            streamSlug = match[1]; // e.g., "engineering"
            courseSlug = match[2] || null; // e.g., "btech" or null
        }
    }

    // Parse SEO-friendly URL and auto-apply filters
    useEffect(() => {
        const initializeFilters = async () => {
            const autoFilters = {};

            // Handle stream slug from URL (e.g., "engineering" from "/engineering-colleges")
            if (streamSlug) {
                const streamData = await getStreamFromSlug(streamSlug);
                if (streamData) {
                    autoFilters.stream = streamData.name;
                    // Set stream details for breadcrumb and description
                    setStream(streamData);
                }
            }

            // Handle course slug from URL (e.g., "btech" from "/engineering-colleges/btech")
            if (courseSlug) {
                const courseName = await getCourseNameFromSlug(courseSlug);
                if (courseName) {
                    autoFilters.courses = courseName;
                }
            }

            // Apply auto-filters if we found any
            if (Object.keys(autoFilters).length > 0) {
                updateFilters(autoFilters);
            }
        };

        initializeFilters();
    }, [streamSlug, courseSlug]);

    // Helper: Fetch full stream details from backend by slug
    const getStreamFromSlug = async (slug) => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/streams`);
            const result = await response.json();

            if (result.success && Array.isArray(result.data)) {
                const stream = result.data.find(s => s.id === slug);
                return stream || null;
            }

            console.warn('Invalid API response:', result);
            return null;
        } catch (err) {
            console.error('Error fetching stream from slug:', err);
            return null;
        }
    };

    // Helper: Convert course slug to course name by querying filter options
    const getCourseNameFromSlug = async (slug) => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/filters/active`);
            const data = await response.json();

            if (data.success) {
                const coursesFilter = data.data.find(f => f.filterId === 'courses');
                if (coursesFilter) {
                    const option = coursesFilter.options.find(opt =>
                        opt.metadata?.slug === slug ||
                        opt.value.toLowerCase().replace(/[^a-z0-9]+/g, '-') === slug
                    );
                    return option?.value;
                }
            }
        } catch (err) {
            console.error('Error fetching course from slug:', err);
        }
        return null;
    };

    useEffect(() => {
        if (streamId) {
            fetchStreamData();
        }
    }, [streamId]);

    useEffect(() => {
        fetchColleges();
    }, [filters, sortBy, order, page]);

    const fetchStreamData = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/streams/${streamId}`);
            const data = await response.json();
            if (data.success) {
                setStream(data.data);
            }
        } catch (err) {
            console.error('Error fetching stream:', err);
        }
    };

    const fetchColleges = async () => {
        try {
            setLoading(true);
            const params = new URLSearchParams();

            Object.keys(filters).forEach(key => {
                if (filters[key]) params.append(key, filters[key]);
            });

            params.append('sortBy', sortBy);
            params.append('order', order);
            params.append('page', page);
            params.append('limit', 20);

            const response = await fetch(`${import.meta.env.VITE_API_URL}/colleges?${params.toString()}`);
            const data = await response.json();

            if (data.success) {
                setColleges(data.data);
                setTotalPages(data.pages);
                setTotalColleges(data.total);
            }
        } catch (err) {
            setError('Failed to load colleges');
            console.error('Error fetching colleges:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50/50">
            {/* Header - TEMPORARILY REMOVED */}
            {stream && (
                <div className="bg-white border-b border-gray-200 sticky top-0 z-30">
                    <div className="container mx-auto px-4 max-w-7xl py-6">
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                                <span>Home</span>
                                <span>/</span>
                                <span className="font-medium text-gray-900">{stream.name}</span>
                                {filters.courses && (
                                    <>
                                        <span>/</span>
                                        <span className="font-medium text-gray-900">{filters.courses}</span>
                                    </>
                                )}
                            </div>

                            <h1 className="text-2xl md:text-4xl font-extrabold text-[#0B3C5D] tracking-tight">
                                {filters.courses ? `${filters.courses} Colleges` : `${stream.name} Colleges`}
                            </h1>

                            <p className="text-gray-500 max-w-2xl text-sm md:text-base">
                                {stream.description}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <div className="container mx-auto px-4 max-w-7xl py-8">

                {/* Mobile Filter Toggle (Visible only on small screens) */}
                <div className="md:hidden mb-6">
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                        <DynamicFilterSidebar
                            filters={filters}
                            onFilterChange={updateFilters}
                            onClearFilters={clearFilters}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                    {/* Filter Sidebar (Desktop) */}
                    <div className="hidden md:block relative md:col-span-4 lg:col-span-3">
                        <DynamicFilterSidebar
                            filters={filters}
                            onFilterChange={updateFilters}
                            onClearFilters={clearFilters}
                        />
                    </div>

                    {/* Results Section */}
                    <div className="min-w-0 space-y-6 md:col-span-8 lg:col-span-9">
                        {/* Results Header */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div>
                                <h2 className="text-lg font-bold text-gray-900">
                                    {totalColleges} {totalColleges === 1 ? 'College' : 'Colleges'} Found
                                </h2>
                                <p className="text-sm text-gray-500 mt-1">
                                    Showing page <span className="font-medium text-gray-900">{page}</span> of <span className="font-medium text-gray-900">{totalPages}</span>
                                </p>
                            </div>
                            <SortControls
                                sortBy={sortBy}
                                order={order}
                                onSortChange={updateSort}
                            />
                        </div>

                        {/* Loading State */}
                        {loading && (
                            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
                                <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-100 border-t-[#0B3C5D] mb-4"></div>
                                <p className="text-gray-500 font-medium">Finding the best colleges for you...</p>
                            </div>
                        )}

                        {/* Error State */}
                        {error && (
                            <div className="bg-red-50 border border-red-100 rounded-2xl p-8 text-center">
                                <p className="text-red-600 font-semibold mb-3">{error}</p>
                                <button
                                    onClick={fetchColleges}
                                    className="px-6 py-2.5 bg-white text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors font-semibold shadow-sm"
                                >
                                    Try Again
                                </button>
                            </div>
                        )}

                        {/* College List */}
                        {!loading && !error && (
                            <>
                                {colleges.length > 0 ? (
                                    <>
                                        <div className="flex flex-col gap-5">
                                            {colleges.map((college) => (
                                                <CollegeListCard key={college._id} college={college} />
                                            ))}
                                        </div>

                                        {/* Pagination */}
                                        <div className="mt-8">
                                            <Pagination
                                                currentPage={page}
                                                totalPages={totalPages}
                                                onPageChange={setPage}
                                            />
                                        </div>
                                    </>
                                ) : (
                                    <div className="flex flex-col items-center justify-center py-24 bg-white rounded-2xl border border-gray-100 dashed-border shadow-sm text-center px-4">
                                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 text-3xl">🔍</div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">No colleges found</h3>
                                        <p className="text-gray-500 mb-6 max-w-md mx-auto">We couldn't find any colleges matching your current filters. Try adjusting your search criteria.</p>
                                        <button
                                            onClick={clearFilters}
                                            className="px-6 py-2.5 bg-[#0B3C5D] text-white rounded-lg hover:bg-[#092b44] transition-colors font-semibold shadow-lg shadow-blue-900/10"
                                        >
                                            Clear All Filters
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

export default FilterPage;
