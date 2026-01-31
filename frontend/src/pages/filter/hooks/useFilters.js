import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

const useFilters = (defaultStream = '') => {
    const [searchParams, setSearchParams] = useSearchParams();

    const [filters, setFilters] = useState({
        stream: searchParams.get('stream') || defaultStream,
        city: searchParams.get('city') || '',
        state: searchParams.get('state') || '',
        ownership: searchParams.get('ownership') || '',
        minFees: searchParams.get('minFees') || '',
        maxFees: searchParams.get('maxFees') || '',
        minRating: searchParams.get('minRating') || '',
        specialization: searchParams.get('specialization') || ''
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

        Object.keys(filters).forEach(key => {
            if (filters[key]) params[key] = filters[key];
        });

        if (sortBy) params.sortBy = sortBy;
        if (order) params.order = order;
        if (page > 1) params.page = page;

        setSearchParams(params);
    }, [filters, sortBy, order, page]);

    const updateFilters = (newFilters) => {
        setFilters(prev => ({ ...prev, ...newFilters }));
        setPage(1); // Reset to first page
    };

    const clearFilters = () => {
        setFilters({
            stream: defaultStream,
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
