/**
 * OPTIMIZED URL Utilities - Professional Hierarchical Structure
 * Pattern: /[city]/[stream]-colleges/[course]?[secondary-filters]
 */

/**
 * Convert text to URL-friendly slug
 * @param {string} text - Text to convert
 * @returns {string} - URL-friendly slug
 */
export const toSlug = (text) => {
    if (!text) return '';
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')           // Replace spaces with -
        .replace(/[^\w\-]+/g, '-')      // Remove all non-word chars except hyphens
        .replace(/\-\-+/g, '-')         // Replace multiple - with single -
        .replace(/^-+/, '')             // Trim - from start
        .replace(/-+$/, '');            // Trim - from end
};

/**
 * Convert slug back to display text (capitalize first letter of each word)
 * @param {string} slug - URL slug
 * @returns {string} - Display text
 */
export const fromSlug = (slug) => {
    if (!slug) return '';
    return slug
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
};

/**
 * Build OPTIMIZED URL from filter state
 * Pattern: /[city]/[stream]-colleges/[course]?[secondary-filters]
 * 
 * @param {object} filters - Filter state object
 * @returns {string} - Optimized URL path + query
 * 
 * Examples:
 * { city: "Pune", stream: "engineering" } 
 *   → "/pune/engineering-colleges"
 * 
 * { city: "Pune", stream: "engineering", courses: ["B.Tech"] }
 *   → "/pune/engineering-colleges/btech"
 * 
 * { city: "Pune", stream: "engineering", courses: ["B.Tech"], specialisation: "CSE" }
 *   → "/pune/engineering-colleges/btech?specialisation=cse"
 */
export const buildOptimizedUrl = (filters) => {
    const {
        city,
        City,           // Handle both cases
        stream,
        courses,
        specialisation,
        Specialisation, // Handle both cases
        ...secondaryFilters
    } = filters;

    const pathParts = [];

    // 1. City (REQUIRED for optimized URLs, position 1)
    const cityValue = city || City;
    if (cityValue) {
        pathParts.push(toSlug(cityValue));
    }

    // 2. Stream (position 2)
    if (stream) {
        pathParts.push(`${toSlug(stream)}-colleges`);
    }

    // 3. Course (position 3 - take first if multiple)
    if (courses && courses.length > 0) {
        const firstCourse = Array.isArray(courses) ? courses[0] : courses;
        pathParts.push(toSlug(firstCourse));
    }

    // Build base path
    let basePath = '/';

    // If we have city, use optimized structure
    if (cityValue && stream) {
        basePath = '/' + pathParts.join('/');
    }
    // Fallback to old structure if no city
    else if (stream && !cityValue) {
        basePath = `/${toSlug(stream)}-colleges`;
        if (courses && courses.length > 0) {
            basePath += `/${toSlug(courses[0])}`;
        }
    }
    // Just stream
    else if (stream) {
        basePath = `/${toSlug(stream)}-colleges`;
    }
    else {
        basePath = '/colleges';
    }

    // Build query params for secondary filters
    const queryParams = new URLSearchParams();

    // Handle specialisation specially
    const specValue = specialisation || Specialisation;
    if (specValue) {
        queryParams.set('specialisation', toSlug(specValue));
    }

    // Add other secondary filters
    Object.entries(secondaryFilters).forEach(([key, value]) => {
        if (value && value !== '' && value.length !== 0) {
            // Skip these - they're in path
            if (['state', 'State'].includes(key)) return;

            const slugKey = toSlug(key);
            if (Array.isArray(value)) {
                // Multiple values: join with commas (except courses - only first is in path)
                if (key === 'courses' && value.length > 1) {
                    // Additional courses beyond first go in query
                    queryParams.set(slugKey, value.slice(1).map(v => toSlug(v)).join(','));
                } else {
                    queryParams.set(slugKey, value.map(v => toSlug(v)).join(','));
                }
            } else {
                queryParams.set(slugKey, toSlug(value));
            }
        }
    });

    const queryString = queryParams.toString();
    return queryString ? `${basePath}?${queryString}` : basePath;
};

/**
 * Parse OPTIMIZED URL to filter state
 * Pattern: /[city]/[stream]-colleges/[course]?[secondary-filters]
 * 
 * @param {string} pathname - URL pathname
 * @param {URLSearchParams} searchParams - URL search params
 * @returns {object} - Filter state object
 * 
 * Examples:
 * "/pune/engineering-colleges" 
 *   → { City: "Pune", stream: "engineering" }
 * 
 * "/pune/engineering-colleges/btech"
 *   → { City: "Pune", stream: "engineering", courses: ["Btech"] }
 * 
 * "/pune/engineering-colleges/btech?specialisation=cse"
 *   → { City: "Pune", stream: "engineering", courses: ["Btech"], Specialisation: "Cse" }
 */
export const parseOptimizedUrl = (pathname, searchParams) => {
    const filters = {};

    // Remove leading/trailing slashes and split
    const pathParts = pathname.split('/').filter(Boolean);

    if (pathParts.length === 0) {
        return filters;
    }

    // Try to detect URL pattern
    // Pattern 1: /city/stream-colleges/course (OPTIMIZED)
    // Pattern 2: /stream-colleges/course (OLD - fallback)

    let currentIndex = 0;

    // Check if first part is a city (doesn't end with -colleges)
    if (pathParts[currentIndex] && !pathParts[currentIndex].endsWith('-colleges')) {
        // This is likely a city
        filters.City = fromSlug(pathParts[currentIndex]);
        currentIndex++;
    }

    // Next should be stream-colleges
    if (pathParts[currentIndex] && pathParts[currentIndex].endsWith('-colleges')) {
        const streamPart = pathParts[currentIndex];
        filters.stream = streamPart.replace('-colleges', '');
        currentIndex++;
    }

    // Next could be course
    if (pathParts[currentIndex]) {
        filters.courses = [fromSlug(pathParts[currentIndex])];
        currentIndex++;
    }

    // Parse query params for secondary filters
    searchParams.forEach((value, key) => {
        // Convert key from slug to readable
        const filterKey = fromSlug(key);

        if (value.includes(',')) {
            // Multiple values
            filters[filterKey] = value.split(',').map(v => fromSlug(v.trim()));
        } else {
            filters[filterKey] = fromSlug(value);
        }
    });

    return filters;
};

/**
 * Check if URL is using optimized pattern
 * @param {string} pathname 
 * @returns {boolean}
 */
export const isOptimizedUrl = (pathname) => {
    const parts = pathname.split('/').filter(Boolean);

    // Optimized URLs have city first (no -colleges suffix on first part)
    // And second part has -colleges suffix
    return parts.length >= 2 &&
        !parts[0].endsWith('-colleges') &&
        parts[1] && parts[1].endsWith('-colleges');
};

/**
 * Convert old URL to new optimized format
 * @param {string} oldPath - Old URL path
 * @param {URLSearchParams} searchParams - Query params
 * @returns {string} - New optimized URL
 * 
 * Example:
 * "/engineering-colleges/btech?city=pune" → "/pune/engineering-colleges/btech"
 */
export const migrateToOptimizedUrl = (oldPath, searchParams) => {
    const oldFilters = parseOptimizedUrl(oldPath, searchParams);
    return buildOptimizedUrl(oldFilters);
};
