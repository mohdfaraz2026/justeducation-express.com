import { useState, useEffect, useMemo } from 'react';
import { FaChevronDown, FaChevronUp, FaTimes, FaFilter } from 'react-icons/fa';
import RadioFilter from '../FilterInputs/RadioFilter';
import CheckboxFilter from '../FilterInputs/CheckboxFilter';
import TextFilter from '../FilterInputs/TextFilter';
import CourseFilter from '../FilterInputs/CourseFilter';

const DynamicFilterSidebar = ({ filters, onFilterChange, onClearFilters }) => {
    const [expandedSections, setExpandedSections] = useState({});
    const [rawFilters, setRawFilters] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch filters ONLY ONCE on mount (not on every filter change)
    useEffect(() => {
        fetchActiveFilters();
    }, []); // Empty dependency - fetch once only

    const fetchActiveFilters = async () => {
        try {
            setLoading(true);
            const response = await fetch(`${import.meta.env.VITE_API_URL}/filters/active`);
            const data = await response.json();

            if (data.success) {
                setRawFilters(data.data);

                // Auto-expand first 5 filters
                const initialExpanded = {};
                data.data.slice(0, 5).forEach(filter => {
                    initialExpanded[filter.filterId] = true;
                });
                setExpandedSections(initialExpanded);
            }
        } catch (error) {
            console.error('Error fetching filters:', error);
        } finally {
            setLoading(false);
        }
    };

    // Apply dependent filtering INSTANTLY using useMemo (no refetch!)
    const activeFilters = useMemo(() => {
        let filteredFilters = [...rawFilters];

        // Rule 1: ALWAYS hide Stream filter from sidebar
        filteredFilters = filteredFilters.filter(f => f.filterId !== 'stream');

        // Rule 2: Filter Courses to show only courses from selected stream
        const selectedStream = filters.stream;
        if (selectedStream) {
            filteredFilters = filteredFilters.map(filter => {
                if (filter.filterId === 'courses') {
                    const streamLower = selectedStream.toLowerCase();
                    return {
                        ...filter,
                        options: filter.options.filter(opt => {
                            const streamName = (opt.metadata?.streamName || '').toLowerCase();
                            const streamId = (opt.metadata?.streamId || '').toLowerCase();
                            return streamName === streamLower ||
                                streamId === streamLower ||
                                streamName.includes(streamLower) ||
                                streamLower.includes(streamName);
                        })
                    };
                }
                return filter;
            });
        }

        // Rule 3: Filter Specialisations based on selected courses OR stream
        const selectedCourses = filters.courses;
        filteredFilters = filteredFilters.map(filter => {
            if (filter.filterId === 'specialisation') {
                let filteredOptions = filter.options;

                // If courses are selected, show only specs from those courses
                if (selectedCourses && selectedCourses.length > 0) {
                    filteredOptions = filter.options.filter(opt => {
                        const courseName = opt.metadata?.courseName || '';
                        return selectedCourses.some(c =>
                            c.toLowerCase() === courseName.toLowerCase() ||
                            courseName.toLowerCase().includes(c.toLowerCase())
                        );
                    });
                }
                // Else if stream is selected, show specs from that stream
                else if (selectedStream) {
                    const streamLower = selectedStream.toLowerCase();
                    filteredOptions = filter.options.filter(opt => {
                        const streamName = (opt.metadata?.streamName || '').toLowerCase();
                        const streamId = (opt.metadata?.streamId || '').toLowerCase();
                        return streamName === streamLower ||
                            streamId === streamLower ||
                            streamName.includes(streamLower) ||
                            streamLower.includes(streamName);
                    });
                }

                return { ...filter, options: filteredOptions };
            }
            return filter;
        });

        return filteredFilters;
    }, [rawFilters, filters.stream, filters.courses]);

    // DEBUG: Log filter state
    useEffect(() => {
        console.group('🔍 FILTER DEBUG');
        console.log('1. Selected stream:', filters.stream);
        console.log('2. Raw filters count:', rawFilters.length);

        const courseFilter = rawFilters.find(f => f.filterId === 'courses');
        if (courseFilter) {
            console.log('3. Total course options:', courseFilter.options?.length);
            console.log('4. Sample course metadata:', courseFilter.options?.[0]?.metadata);
            console.log('5. All course options:', courseFilter.options?.map(opt => ({
                value: opt.value,
                streamId: opt.metadata?.streamId,
                streamName: opt.metadata?.streamName
            })));
        }

        const filteredCourseFilter = activeFilters.find(f => f.filterId === 'courses');
        if (filteredCourseFilter) {
            console.log('6. Filtered course options:', filteredCourseFilter.options?.length);
            console.log('7. Filtered courses:', filteredCourseFilter.options?.map(opt => opt.value));
        }

        console.groupEnd();
    }, [rawFilters, activeFilters, filters.stream]);



    const toggleSection = (filterId) => {
        setExpandedSections(prev => ({
            ...prev,
            [filterId]: !prev[filterId]
        }));
    };

    const handleFilterChange = (filterId, value) => {
        onFilterChange({ [filterId]: value });
    };

    const FilterSection = ({ filter, isExpanded, onToggle, children }) => (
        <div className="border-b border-gray-100 last:border-0 py-5">
            <button
                onClick={onToggle}
                className="w-full flex justify-between items-center text-left group"
            >
                <span className="font-bold text-gray-800 text-[15px] group-hover:text-[#0B3C5D] transition-colors">
                    {filter.displayName}
                </span>
                {isExpanded ? (
                    <FaChevronUp className="text-xs text-gray-400 group-hover:text-[#0B3C5D]" />
                ) : (
                    <FaChevronDown className="text-xs text-gray-400 group-hover:text-[#0B3C5D]" />
                )}
            </button>
            <div className={`grid transition-all duration-300 ease-in-out ${isExpanded ? 'grid-rows-[1fr] mt-4 opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                    {children}
                </div>
            </div>
        </div>
    );

    const renderFilter = (filter) => {
        const currentValue = filters[filter.name] || filters[filter.filterId] || '';

        // Use specialized CourseFilter for courses
        if (filter.filterId === 'courses') {
            return (
                <CourseFilter
                    filter={filter}
                    selectedValues={Array.isArray(currentValue) ? currentValue : currentValue ? [currentValue] : []}
                    onChange={(values) => handleFilterChange(filter.filterId, values.length > 0 ? values : null)}
                />
            );
        }

        switch (filter.type) {
            case 'radio':
                return (
                    <RadioFilter
                        filter={filter}
                        selectedValue={currentValue}
                        onChange={(value) => handleFilterChange(filter.name, value)}
                    />
                );

            case 'checkbox':
            case 'multi-select':
                return (
                    <CheckboxFilter
                        filter={filter}
                        selectedValues={Array.isArray(currentValue) ? currentValue : currentValue ? [currentValue] : []}
                        onChange={(values) => handleFilterChange(filter.name, values.length > 0 ? values : null)}
                    />
                );

            case 'text':
                return (
                    <TextFilter
                        filter={filter}
                        value={currentValue}
                        onChange={(value) => handleFilterChange(filter.name, value)}
                    />
                );

            case 'nested':
                // For nested filters like location, render text inputs for now
                // TODO: Implement proper nested filter UI
                return (
                    <div className="space-y-3">
                        {filter.options.filter(opt => !opt.parentValue).slice(0, 3).map(option => (
                            <TextFilter
                                key={option._id}
                                filter={{ ...filter, displayName: option.label }}
                                value={filters[option.value.toLowerCase()] || ''}
                                onChange={(value) => handleFilterChange(option.value.toLowerCase(), value)}
                            />
                        ))}
                    </div>
                );

            default:
                return <div className="text-xs text-gray-500">Unsupported filter type: {filter.type}</div>;
        }
    };

    if (loading) {
        return (
            <div className="w-full lg:w-80 bg-white rounded-2xl shadow-md border border-gray-100 p-5 sticky top-24 max-h-[calc(100vh-6rem)]">
                <div className="flex items-center justify-center py-12">
                    <div className="text-gray-400">Loading filters...</div>
                </div>
            </div>
        );
    }

    // Get active filter values for displaying selected chips
    const getSelectedFilters = () => {
        const selected = [];
        Object.entries(filters).forEach(([key, value]) => {
            if (value && value !== '' && value.length !== 0) {
                const filterConfig = activeFilters.find(f => f.filterId === key || f.name === key);
                if (filterConfig) {
                    if (Array.isArray(value)) {
                        value.forEach(v => {
                            selected.push({ key, value: v, label: v, displayName: filterConfig.displayName });
                        });
                    } else {
                        selected.push({ key, value, label: value, displayName: filterConfig.displayName });
                    }
                }
            }
        });
        return selected;
    };

    const handleRemoveFilter = (filterKey, filterValue) => {
        const currentValue = filters[filterKey];
        if (Array.isArray(currentValue)) {
            const newValue = currentValue.filter(v => v !== filterValue);
            handleFilterChange(filterKey, newValue.length > 0 ? newValue : null);
        } else {
            handleFilterChange(filterKey, null);
        }
    };

    const selectedFilters = getSelectedFilters();

    return (
        <div className="bg-white rounded-xl shadow-md border border-gray-100">
            {/* Header */}
            <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-[#0B3C5D] to-[#0F4D73] rounded-t-xl">
                <div className="flex items-center gap-3">
                    <FaFilter className="text-white text-lg" />
                    <h2 className="text-xl font-bold text-white">Filters</h2>
                </div>
                <button
                    onClick={onClearFilters}
                    className="text-white hover:bg-white/20 px-3 py-1.5 rounded-lg transition-all text-sm font-medium flex items-center gap-2"
                >
                    <FaTimes className="text-xs" />
                    Clear All
                </button>
            </div>


            {/* Selected Filters Section */}
            {selectedFilters.length > 0 && (
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex-shrink-0">
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">Selected Filters</h3>
                    <div className="flex flex-wrap gap-2">
                        {selectedFilters.map((filter, index) => (
                            <div
                                key={`${filter.key}-${filter.value}-${index}`}
                                className="inline-flex items-center gap-2 bg-white border border-gray-300 rounded-lg px-3 py-1.5 text-sm"
                            >
                                <span className="text-gray-700">{filter.label}</span>
                                <button
                                    onClick={() => handleRemoveFilter(filter.key, filter.value)}
                                    className="text-gray-400 hover:text-red-600 transition-colors"
                                    aria-label="Remove filter"
                                >
                                    <FaTimes className="text-xs" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Filter List - No internal scroll, uses main page scroll */}
            <div className="px-6 py-2">
                {/* Dynamic Filters */}
                {activeFilters.map((filter) => (
                    <FilterSection
                        key={filter._id}
                        filter={filter}
                        isExpanded={expandedSections[filter.filterId]}
                        onToggle={() => toggleSection(filter.filterId)}
                    >
                        {renderFilter(filter)}
                    </FilterSection>
                ))}

                {activeFilters.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                        No filters available
                    </div>
                )}
            </div>
        </div>
    );
};

export default DynamicFilterSidebar;
