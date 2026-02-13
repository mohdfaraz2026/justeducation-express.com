import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useLocation, useMatch, useSearchParams } from 'react-router-dom';
import { DynamicFilterSidebar, SortControls } from '../components';
import { useFilters } from '../hooks';
import { collegesAPI } from '../../../services/api';
import { parseOptimizedUrl, isOptimizedUrl } from '../../../shared/utils';
import { Breadcrumb } from '../../../shared/components/ui';

const FilterPage = () => {
    const { streamId, streamSlug, courseSlug, city, stream, course } = useParams();
    const location = useLocation();
    const [searchParams] = useSearchParams();
    const [colleges, setColleges] = useState([]);
    const [loading, setLoading] = useState(true);
    const [totalResults, setTotalResults] = useState(0);

    // Parse URL to get initial filter state
    const initialFilters = useMemo(() => {
        const parsed = parseOptimizedUrl(location.pathname, searchParams);

        // DEBUG: Log URL parsing
        console.log('📍 FilterPage URL Parsing:', {
            pathname: location.pathname,
            params: { city, stream, course, streamSlug, courseSlug },
            parsedFilters: parsed,
            isOptimized: isOptimizedUrl(location.pathname)
        });

        return parsed;
    }, [location.pathname, searchParams, city, stream, course, streamSlug, courseSlug]);

    // Get default stream for useFilters
    const defaultStream = initialFilters.stream || streamId || streamSlug?.replace('-colleges', '') || '';

    const { filters, sortBy, order, page, updateFilters, clearFilters, updateSort, setPage } = useFilters(defaultStream, initialFilters);

    // Fetch colleges based on filters
    useEffect(() => {
        const fetchColleges = async () => {
            setLoading(true);
            try {
                const params = {
                    ...filters,
                    sortBy,
                    order,
                    page,
                    limit: 20
                };

                const response = await collegesAPI.getAll(params);
                setColleges(response.data.colleges || []);
                setTotalResults(response.data.total || 0);
            } catch (error) {
                console.error('Error fetching colleges:', error);
                setColleges([]);
            } finally {
                setLoading(false);
            }
        };

        fetchColleges();
    }, [filters, sortBy, order, page]);

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Filter Sidebar */}
                    <div className="lg:col-span-1">
                        <DynamicFilterSidebar
                            filters={filters}
                            onFilterChange={updateFilters}
                            onClearFilters={clearFilters}
                        />
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        {/* Breadcrumb Navigation */}
                        <Breadcrumb filters={filters} />

                        {/* Sort Controls */}
                        <SortControls
                            sortBy={sortBy}
                            order={order}
                            updateSort={updateSort}
                            totalResults={totalResults}
                        />

                        {/* College List */}
                        {loading ? (
                            <div className="flex items-center justify-center py-20">
                                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[#F57C00]"></div>
                            </div>
                        ) : colleges.length > 0 ? (
                            <div className="space-y-4 mt-6">
                                {colleges.map((college) => (
                                    <div
                                        key={college._id}
                                        className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                                    >
                                        <div className="flex items-start gap-4">
                                            {college.logo && (
                                                <img
                                                    src={college.logo}
                                                    alt={college.name}
                                                    className="w-20 h-20 object-contain rounded-lg"
                                                />
                                            )}
                                            <div className="flex-1">
                                                <h3 className="text-xl font-bold text-[#0B3C5D] mb-2">
                                                    {college.name}
                                                </h3>
                                                <p className="text-gray-600 text-sm mb-2">
                                                    {college.location?.city}, {college.location?.state}
                                                </p>
                                                <p className="text-gray-700 line-clamp-2">
                                                    {college.description}
                                                </p>
                                                <div className="flex items-center gap-4 mt-4">
                                                    {college.rating && (
                                                        <span className="text-sm font-semibold text-[#F57C00]">
                                                            ⭐ {college.rating}/5
                                                        </span>
                                                    )}
                                                    {college.ownership && (
                                                        <span className="text-sm text-gray-600">
                                                            {college.ownership}
                                                        </span>
                                                    )}
                                                    {college.established && (
                                                        <span className="text-sm text-gray-600">
                                                            Est. {college.established}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20">
                                <p className="text-gray-600 text-lg">No colleges found matching your filters.</p>
                                <button
                                    onClick={clearFilters}
                                    className="mt-4 px-6 py-2 bg-[#F57C00] text-white rounded-lg hover:bg-[#E67300] transition-colors"
                                >
                                    Clear Filters
                                </button>
                            </div>
                        )}

                        {/* Pagination */}
                        {!loading && colleges.length > 0 && (
                            <div className="flex justify-center gap-2 mt-8">
                                <button
                                    onClick={() => setPage(Math.max(1, page - 1))}
                                    disabled={page === 1}
                                    className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Previous
                                </button>
                                <span className="px-4 py-2 bg-white border border-gray-300 rounded-lg">
                                    Page {page}
                                </span>
                                <button
                                    onClick={() => setPage(page + 1)}
                                    disabled={colleges.length < 20}
                                    className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FilterPage;
