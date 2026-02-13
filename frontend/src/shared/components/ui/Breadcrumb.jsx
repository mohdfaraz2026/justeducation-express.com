import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { parseOptimizedUrl, fromSlug, isOptimizedUrl } from '../../utils';

/**
 * Breadcrumb Component - Hierarchical Navigation (Tailwind Only)
 * Shows clickable path: Home > City > Stream > Course > Filters
 */
const Breadcrumb = ({ filters = {} }) => {
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);

    // Parse current URL to get all segments
    const parsedUrl = parseOptimizedUrl(location.pathname, searchParams);

    const breadcrumbs = [];

    // 1. Home - Always first
    breadcrumbs.push({
        label: 'Home',
        path: '/',
        active: false
    });

    // 2. City (if present)
    if (parsedUrl.City || filters.City) {
        const city = parsedUrl.City || filters.City;
        breadcrumbs.push({
            label: city,
            path: `/${city.toLowerCase()}`,
            active: false
        });
    }

    // 3. Stream (if present)
    if (parsedUrl.stream || filters.stream) {
        const stream = parsedUrl.stream || filters.stream;
        const city = parsedUrl.City || filters.City;

        // Build path: /city/stream-colleges OR /stream-colleges
        const streamPath = city
            ? `/${city.toLowerCase()}/${stream}-colleges`
            : `/${stream}-colleges`;

        breadcrumbs.push({
            label: `${fromSlug(stream)} Colleges`,
            path: streamPath,
            active: false
        });
    }

    // 4. Course (if present)
    if (parsedUrl.courses && parsedUrl.courses.length > 0) {
        const course = parsedUrl.courses[0];
        const stream = parsedUrl.stream || filters.stream;
        const city = parsedUrl.City || filters.City;

        // Build path with course
        const coursePath = city
            ? `/${city.toLowerCase()}/${stream}-colleges/${course.toLowerCase().replace(/\s+/g, '-')}`
            : `/${stream}-colleges/${course.toLowerCase().replace(/\s+/g, '-')}`;

        breadcrumbs.push({
            label: course,
            path: coursePath,
            active: false
        });
    }

    // 5. Filters (query params) - Show as labels, not links
    const queryFilters = [];
    searchParams.forEach((value, key) => {
        if (!['sortBy', 'order', 'page'].includes(key)) {
            queryFilters.push({
                label: `${fromSlug(key)}: ${fromSlug(value)}`,
                active: true
            });
        }
    });

    // Mark last item as active
    if (breadcrumbs.length > 0 && queryFilters.length === 0) {
        breadcrumbs[breadcrumbs.length - 1].active = true;
    }

    return (
        <nav
            aria-label="Breadcrumb"
            className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 rounded-lg shadow-sm mb-6"
        >
            <ol className="flex flex-wrap items-center gap-2 text-sm md:text-base">
                {breadcrumbs.map((crumb, index) => (
                    <li
                        key={index}
                        className="flex items-center"
                    >
                        {crumb.active ? (
                            <span className="font-semibold text-gray-800 px-2 py-1">
                                {crumb.label}
                            </span>
                        ) : (
                            <Link
                                to={crumb.path}
                                className="text-blue-600 hover:text-blue-800 hover:underline font-medium px-2 py-1 rounded hover:bg-blue-100 transition-all duration-200"
                            >
                                {crumb.label}
                            </Link>
                        )}
                        {index < breadcrumbs.length - 1 && (
                            <span className="text-gray-400 font-semibold mx-1 select-none">›</span>
                        )}
                    </li>
                ))}

                {/* Show active filters as non-clickable items */}
                {queryFilters.map((filter, index) => (
                    <li key={`filter-${index}`} className="flex items-center">
                        <span className="text-gray-400 font-semibold mx-1 select-none">›</span>
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                            {filter.label}
                        </span>
                    </li>
                ))}
            </ol>
        </nav>
    );
};

export default Breadcrumb;
