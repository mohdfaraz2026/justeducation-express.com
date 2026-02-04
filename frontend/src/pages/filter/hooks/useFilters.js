import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

const useFilters = (defaultStream = '') => {
    const [searchParams, setSearchParams] = useSearchParams();

    // Initialize filters from URL params dynamically
    const [filters, setFilters] = useState(() => {
        const initialFilters = {};

        // Get all params from URL
        for (let [key, value] of searchParams.entries()) {
            if (key !== 'sortBy' && key !== 'order' && key !== 'page') {
                initialFilters[key] = value;
            }
        }

        // Set default stream if provided
        if (defaultStream && !initialFilters.stream) {
            initialFilters.stream = defaultStream;
        }

        return initialFilters;
    });

    useEffect(() => {
        const streamFromQuery = searchParams.get('stream') || '';
        if (!streamFromQuery && defaultStream && filters.stream !== defaultStream) {
            setFilters(prev => ({ ...prev, stream: defaultStream }));
        }
    }, [defaultStream]);

    const [sortBy, setSortBy] = useState(searchParams.get('sortBy') || 'rating');
    const [order, setOrder] = useState(searchParams.get('order') || 'desc');
    const [page, setPage] = useState(parseInt(searchParams.get('page')) || 1);

    // Update URL when filters change
    useEffect(() => {
        const params = {};

        // Add all filter params EXCEPT stream and courses (they're in the URL path for SEO)
        Object.keys(filters).forEach(key => {
            // Skip stream and courses - they should be in the path, not query params
            if (key === 'stream' || key === 'courses') {
                return;
            }

            if (filters[key]) {
                // Handle arrays (for multi-select filters)
                if (Array.isArray(filters[key])) {
                    params[key] = filters[key].join(',');
                } else {
                    params[key] = filters[key];
                }
            }
        });

        // Only add sortBy and order if they differ from defaults
        if (sortBy && sortBy !== 'rating') params.sortBy = sortBy;
        if (order && order !== 'desc') params.order = order;
        if (page > 1) params.page = page;

        setSearchParams(params);
    }, [filters, sortBy, order, page]);

    const updateFilters = (newFilters) => {
        setFilters(prev => {
            const updated = { ...prev };

            // Merge new filters
            Object.keys(newFilters).forEach(key => {
                if (newFilters[key] === null || newFilters[key] === '') {
                    delete updated[key];
                } else {
                    updated[key] = newFilters[key];
                }
            });

            return updated;
        });
        setPage(1); // Reset to first page
    };

    const clearFilters = () => {
        setFilters(defaultStream ? { stream: defaultStream } : {});
        setPage(1);
    };

    const updateSort = (newSortBy, newOrder) => {
        setSortBy(newSortBy);
        setOrder(newOrder);
    };

    return {
        filters,
        sortBy,
        order,
        page,
        updateFilters,
        clearFilters,
        updateSort,
        setPage
    };
};

export default useFilters;
