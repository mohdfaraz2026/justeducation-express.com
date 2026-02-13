import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { buildOptimizedUrl, toSlug, fromSlug } from '../../../shared/utils';

const FILTER_STORAGE_KEY = 'justedu_filters';

const useFilters = (defaultStream = '', initialFiltersFromUrl = {}) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    // Initialize filters from URL params or localStorage dynamically
    const [filters, setFilters] = useState(() => {
        // Start with parsed URL filters (from new optimized structure)
        let initialFilters = { ...initialFiltersFromUrl };

        // If no filters from URL, try query params (old style)
        if (Object.keys(initialFilters).length === 0 || (!initialFilters.stream && !initialFilters.City)) {
            // Get all params from URL and convert slugs to readable values
            for (let [key, value] of searchParams.entries()) {
                if (key !== 'sortBy' && key !== 'order' && key !== 'page') {
                    // Convert slugified key back to readable form
                    const readableKey = fromSlug(key);

                    // Handle comma-separated values as arrays
                    if (value.includes(',')) {
                        initialFilters[readableKey] = value.split(',').map(v => fromSlug(v.trim()));
                    } else {
                        initialFilters[readableKey] = fromSlug(value);
                    }
                }
            }
        }

        // If still no URL params, try to load from localStorage
        if (Object.keys(initialFilters).length === 0 || (!initialFilters.stream && !initialFilters.City)) {
            try {
                const stored = localStorage.getItem(FILTER_STORAGE_KEY);
                if (stored) {
                    const parsed = JSON.parse(stored);
                    // Don't restore state from localStorage - should start fresh
                    delete parsed.state;
                    // Merge with existing filters (URL takes precedence)
                    initialFilters = { ...parsed, ...initialFilters };
                }
            } catch (err) {
                console.error('Failed to load filters from localStorage:', err);
            }
        }

        // Set default stream if provided
        if (defaultStream && !initialFilters.stream) {
            initialFilters.stream = defaultStream;
        }

        console.log('🔧 useFilters initialized with:', initialFilters);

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

    // Update URL when filters change - USE OPTIMIZED URL BUILDING
    useEffect(() => {
        // Build optimized URL from filter state
        const newUrl = buildOptimizedUrl(filters);

        // Add sort/page params
        const url = new URL(newUrl, window.location.origin);
        if (sortBy && sortBy !== 'rating') url.searchParams.set('sortBy', sortBy);
        if (order && order !== 'desc') url.searchParams.set('order', order);
        if (page > 1) url.searchParams.set('page', page.toString());

        const finalUrl = url.pathname + url.search;

        console.log('🔄 Updating URL:', {
            filters,
            newUrl: finalUrl,
            currentUrl: window.location.pathname + window.location.search
        });

        // Only navigate if URL actually changed
        if (finalUrl !== (window.location.pathname + window.location.search)) {
            // Use replace: false to create history entries for back button
            // This allows users to navigate back through their filter selections
            navigate(finalUrl, { replace: false });
        }
    }, [filters, sortBy, order, page, navigate]);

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
