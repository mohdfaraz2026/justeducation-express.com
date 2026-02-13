import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

const FILTER_STORAGE_KEY = 'justedu_filters';

const useFilters = (defaultStream = '') => {
    const [searchParams, setSearchParams] = useSearchParams();

    // Initialize filters from URL params or localStorage dynamically
    const [filters, setFilters] = useState(() => {
        const initialFilters = {};

        // Get all params from URL
        for (let [key, value] of searchParams.entries()) {
            if (key !== 'sortBy' && key !== 'order' && key !== 'page') {
                // Handle comma-separated values as arrays
                initialFilters[key] = value.includes(',') ? value.split(',').map(v => v.trim()) : value;
            }
        }

        // If no URL params, try to load from localStorage
        if (Object.keys(initialFilters).length === 0) {
            try {
                const stored = localStorage.getItem(FILTER_STORAGE_KEY);
                if (stored) {
                    const parsed = JSON.parse(stored);
                    // Don't restore state from localStorage - should start fresh
                    delete parsed.state;
                    Object.assign(initialFilters, parsed);
                }
            } catch (err) {
                console.error('Failed to load filters from localStorage:', err);
            }
        }

        // Set default stream if provided
        if (defaultStream && !initialFilters.stream) {
            initialFilters.stream = defaultStream;
        }

        return initialFilters;
    });

    // Ensure stream is set from defaultStream when URL changes
    useEffect(() => {
        const streamFromQuery = searchParams.get('stream') || '';

        console.log('🔍 Stream Setup Debug:', {
            defaultStream,
            streamFromQuery,
            currentFilterStream: filters.stream,
            shouldUpdate: !streamFromQuery && defaultStream && filters.stream !== defaultStream
        });

        // If no stream in query params, use defaultStream from URL path
        if (!streamFromQuery && defaultStream && filters.stream !== defaultStream) {
            console.log('✅ Setting stream to:', defaultStream);
            setFilters(prev => ({ ...prev, stream: defaultStream }));
        }
    }, [defaultStream, filters.stream, searchParams]);

    const [sortBy, setSortBy] = useState(searchParams.get('sortBy') || 'rating');
    const [order, setOrder] = useState(searchParams.get('order') || 'desc');
    const [page, setPage] = useState(parseInt(searchParams.get('page')) || 1);

    // Persist filters to localStorage
    useEffect(() => {
        try {
            // Don't store stream and state in localStorage
            const toStore = { ...filters };
            delete toStore.stream;
            delete toStore.state; // Don't persist state selection

            if (Object.keys(toStore).length > 0) {
                localStorage.setItem(FILTER_STORAGE_KEY, JSON.stringify(toStore));
            } else {
                localStorage.removeItem(FILTER_STORAGE_KEY);
            }
        } catch (err) {
            console.error('Failed to save filters to localStorage:', err);
        }
    }, [filters]);

    // Update URL when filters change
    useEffect(() => {
        const params = {};

        // Add all filter params EXCEPT stream (it's in the URL path for SEO)
        Object.keys(filters).forEach(key => {
            // Skip only stream - it's in the path, not query params
            if (key === 'stream') {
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

        // Use replace: true to avoid cluttering browser history
        setSearchParams(params, { replace: true });
    }, [filters, sortBy, order, page, setSearchParams]);

    const updateFilters = useCallback((newFilters) => {
        setFilters(prev => {
            const updated = { ...prev };

            // Merge new filters
            Object.keys(newFilters).forEach(key => {
                if (newFilters[key] === null || newFilters[key] === '' || (Array.isArray(newFilters[key]) && newFilters[key].length === 0)) {
                    delete updated[key];
                } else {
                    updated[key] = newFilters[key];
                }
            });

            return updated;
        });
        setPage(1); // Reset to first page
    }, []);

    const clearFilters = useCallback(() => {
        setFilters(defaultStream ? { stream: defaultStream } : {});
        setPage(1);
        // Clear localStorage
        try {
            localStorage.removeItem(FILTER_STORAGE_KEY);
        } catch (err) {
            console.error('Failed to clear filters from localStorage:', err);
        }
    }, [defaultStream]);

    const updateSort = useCallback((newSortBy, newOrder) => {
        setSortBy(newSortBy);
        setOrder(newOrder);
    }, []);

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
