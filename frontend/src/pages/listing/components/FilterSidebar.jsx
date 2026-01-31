import { useState, useEffect } from 'react';
import { FaChevronDown, FaChevronUp, FaTimes } from 'react-icons/fa';
import { collegesAPI } from '../../../services/api';

const FilterSidebar = ({ filters, onFilterChange, onClearFilters }) => {
    const [expandedSections, setExpandedSections] = useState({
        location: true,
        fees: true,
        rating: true,
        ownership: true,
        specialization: false
    });
    const [filterOptions, setFilterOptions] = useState({
        cities: [],
        states: [],
        specializations: []
    });

    useEffect(() => {
        fetchFilterOptions();
    }, []);

    const fetchFilterOptions = async () => {
        try {
            const response = await collegesAPI.getFilters();
            setFilterOptions(response.data.data);
        } catch (error) {
            console.error('Error fetching filter options:', error);
        }
    };

    const toggleSection = (section) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    const feeRanges = [
        { label: 'Free', min: 0, max: 0 },
        { label: '< 1 Lakh', min: 0, max: 100000 },
        { label: '1 - 3 Lakh', min: 100000, max: 300000 },
        { label: '3 - 5 Lakh', min: 300000, max: 500000 },
        { label: '5 - 7 Lakh', min: 500000, max: 700000 },
        { label: '7 - 10 Lakh', min: 700000, max: 1000000 },
        { label: '> 10 Lakh', min: 1000000, max: 99999999 }
    ];

    const ratingRanges = [
        { label: '4+ Stars', value: 4 },
        { label: '3+ Stars', value: 3 },
        { label: '2+ Stars', value: 2 },
        { label: '1+ Stars', value: 1 }
    ];

    const ownershipTypes = ['Government', 'Private', 'Semi-Government'];

    const FilterSection = ({ title, isExpanded, onToggle, children }) => (
        <div className="border-b border-gray-200 py-4">
            <button
                onClick={onToggle}
                className="w-full flex justify-between items-center text-left font-semibold text-gray-800 hover:text-[#F57C00] transition-colors"
            >
                <span>{title}</span>
                {isExpanded ? <FaChevronUp className="text-sm" /> : <FaChevronDown className="text-sm" />}
            </button>
            {isExpanded && <div className="mt-3 space-y-2">{children}</div>}
        </div>
    );

    return (
        <div className="w-80 bg-white rounded-lg shadow-sm p-4 sticky top-4 max-h-[calc(100vh-2rem)] overflow-y-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
                <h3 className="text-lg font-bold text-gray-800">Filters</h3>
                <button
                    onClick={onClearFilters}
                    className="text-sm text-[#F57C00] hover:text-[#E67300] font-medium flex items-center gap-1"
                >
                    <FaTimes className="text-xs" />
                    Clear All
                </button>
            </div>

            {/* Location Filter */}
            <FilterSection
                title="Location"
                isExpanded={expandedSections.location}
                onToggle={() => toggleSection('location')}
            >
                <div className="space-y-2">
                    <input
                        type="text"
                        placeholder="Search city..."
                        value={filters.city}
                        onChange={(e) => onFilterChange({ city: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                    />
                    <input
                        type="text"
                        placeholder="Search state..."
                        value={filters.state}
                        onChange={(e) => onFilterChange({ state: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                    />
                </div>
            </FilterSection>

            {/* Fees Filter */}
            <FilterSection
                title="Total Fees"
                isExpanded={expandedSections.fees}
                onToggle={() => toggleSection('fees')}
            >
                <div className="space-y-2">
                    {feeRanges.map((range, index) => (
                        <label key={index} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
                            <input
                                type="radio"
                                name="fees"
                                checked={filters.minFees == range.min && filters.maxFees == range.max}
                                onChange={() => onFilterChange({ minFees: range.min, maxFees: range.max })}
                                className="text-[#F57C00] focus:ring-[#F57C00]"
                            />
                            <span className="text-sm text-gray-700">{range.label}</span>
                        </label>
                    ))}
                </div>
            </FilterSection>

            {/* Rating Filter */}
            <FilterSection
                title="Rating"
                isExpanded={expandedSections.rating}
                onToggle={() => toggleSection('rating')}
            >
                <div className="space-y-2">
                    {ratingRanges.map((range, index) => (
                        <label key={index} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
                            <input
                                type="radio"
                                name="rating"
                                checked={filters.minRating == range.value}
                                onChange={() => onFilterChange({ minRating: range.value })}
                                className="text-[#F57C00] focus:ring-[#F57C00]"
                            />
                            <span className="text-sm text-gray-700">{range.label}</span>
                        </label>
                    ))}
                </div>
            </FilterSection>

            {/* Ownership Filter */}
            <FilterSection
                title="Ownership"
                isExpanded={expandedSections.ownership}
                onToggle={() => toggleSection('ownership')}
            >
                <div className="space-y-2">
                    {ownershipTypes.map((type, index) => (
                        <label key={index} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
                            <input
                                type="radio"
                                name="ownership"
                                checked={filters.ownership === type}
                                onChange={() => onFilterChange({ ownership: type })}
                                className="text-[#F57C00] focus:ring-[#F57C00]"
                            />
                            <span className="text-sm text-gray-700">{type}</span>
                        </label>
                    ))}
                </div>
            </FilterSection>

            {/* Specialization Filter */}
            {filterOptions.specializations.length > 0 && (
                <FilterSection
                    title="Specialization"
                    isExpanded={expandedSections.specialization}
                    onToggle={() => toggleSection('specialization')}
                >
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                        {filterOptions.specializations.slice(0, 10).map((spec, index) => (
                            <label key={index} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
                                <input
                                    type="radio"
                                    name="specialization"
                                    checked={filters.specialization === spec}
                                    onChange={() => onFilterChange({ specialization: spec })}
                                    className="text-[#F57C00] focus:ring-[#F57C00]"
                                />
                                <span className="text-sm text-gray-700">{spec}</span>
                            </label>
                        ))}
                    </div>
                </FilterSection>
            )}
        </div>
    );
};

export default FilterSidebar;
