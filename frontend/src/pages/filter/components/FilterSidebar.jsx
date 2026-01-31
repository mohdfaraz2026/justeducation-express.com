import { useState, useEffect } from 'react';
import { FaChevronDown, FaChevronUp, FaTimes, FaFilter, FaSearch, FaCheck } from 'react-icons/fa';

const FilterSidebar = ({ filters, onFilterChange, onClearFilters }) => {
    const [expandedSections, setExpandedSections] = useState({
        location: true,
        fees: true,
        rating: true,
        ownership: true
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
            const response = await fetch('http://localhost:5000/api/colleges/filters');
            const data = await response.json();
            if (data.success) {
                setFilterOptions(data.data);
            }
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
        <div className="border-b border-gray-100 last:border-0 py-5">
            <button
                onClick={onToggle}
                className="w-full flex justify-between items-center text-left group"
            >
                <span className="font-bold text-gray-800 text-[15px] group-hover:text-[#0B3C5D] transition-colors">{title}</span>
                {isExpanded ?
                    <FaChevronUp className="text-xs text-gray-400 group-hover:text-[#0B3C5D]" /> :
                    <FaChevronDown className="text-xs text-gray-400 group-hover:text-[#0B3C5D]" />
                }
            </button>
            <div className={`grid transition-all duration-300 ease-in-out ${isExpanded ? 'grid-rows-[1fr] mt-4 opactiy-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                    {children}
                </div>
            </div>
        </div>
    );

    // Custom Radio Component
    const CustomRadio = ({ label, name, checked, onChange }) => (
        <label className={`flex items-center gap-3 cursor-pointer p-2 rounded-lg transition-all duration-200 border ${checked ? 'bg-blue-50 border-blue-200 shadow-sm' : 'hover:bg-gray-50 border-transparent'}`}>
            <div className="relative flex items-center justify-center w-5 h-5">
                <input
                    type="radio"
                    name={name}
                    checked={checked}
                    onChange={onChange}
                    className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded-full checked:border-[#0B3C5D] transition-colors"
                />
                <div className="absolute w-2.5 h-2.5 bg-[#0B3C5D] rounded-full scale-0 peer-checked:scale-100 transition-transform duration-200 pointer-events-none"></div>
            </div>
            <span className={`text-sm font-medium ${checked ? 'text-[#0B3C5D]' : 'text-gray-600'}`}>{label}</span>
        </label>
    );

    return (
        <div className="w-full lg:w-80 bg-white rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-gray-100 p-5 sticky top-24 max-h-[calc(100vh-6rem)] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
            {/* Header */}
            <div className="flex justify-between items-center mb-2 pb-4 border-b border-gray-100">
                <div className="flex items-center gap-2 text-[#0B3C5D]">
                    <FaFilter className="text-sm" />
                    <h3 className="text-lg font-bold">Filters</h3>
                </div>
                <button
                    onClick={onClearFilters}
                    className="text-xs text-red-500 hover:text-red-600 font-semibold px-2 py-1 rounded bg-red-50 hover:bg-red-100 transition-colors"
                >
                    Clear All
                </button>
            </div>

            {/* Location Filter */}
            <FilterSection
                title="Location"
                isExpanded={expandedSections.location}
                onToggle={() => toggleSection('location')}
            >
                <div className="space-y-3">
                    <div className="relative">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
                        <input
                            type="text"
                            placeholder="Search city..."
                            value={filters.city}
                            onChange={(e) => onFilterChange({ city: e.target.value })}
                            className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder:text-gray-400 text-gray-700"
                        />
                    </div>
                    <div className="relative">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
                        <input
                            type="text"
                            placeholder="Search state..."
                            value={filters.state}
                            onChange={(e) => onFilterChange({ state: e.target.value })}
                            className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder:text-gray-400 text-gray-700"
                        />
                    </div>
                </div>
            </FilterSection>

            {/* Fees Filter */}
            <FilterSection
                title="Total Fees"
                isExpanded={expandedSections.fees}
                onToggle={() => toggleSection('fees')}
            >
                <div className="space-y-1">
                    {feeRanges.map((range, index) => (
                        <CustomRadio
                            key={index}
                            label={range.label}
                            name="fees"
                            checked={filters.minFees == range.min && filters.maxFees == range.max}
                            onChange={() => onFilterChange({ minFees: range.min, maxFees: range.max })}
                        />
                    ))}
                </div>
            </FilterSection>

            {/* Rating Filter */}
            <FilterSection
                title="Rating"
                isExpanded={expandedSections.rating}
                onToggle={() => toggleSection('rating')}
            >
                <div className="space-y-1">
                    {ratingRanges.map((range, index) => (
                        <CustomRadio
                            key={index}
                            label={range.label}
                            name="rating"
                            checked={filters.minRating == range.value}
                            onChange={() => onFilterChange({ minRating: range.value })}
                        />
                    ))}
                </div>
            </FilterSection>

            {/* Ownership Filter */}
            <FilterSection
                title="Ownership"
                isExpanded={expandedSections.ownership}
                onToggle={() => toggleSection('ownership')}
            >
                <div className="space-y-1">
                    {ownershipTypes.map((type, index) => (
                        <CustomRadio
                            key={index}
                            label={type}
                            name="ownership"
                            checked={filters.ownership === type}
                            onChange={() => onFilterChange({ ownership: type })}
                        />
                    ))}
                </div>
            </FilterSection>
        </div>
    );
};

export default FilterSidebar;
