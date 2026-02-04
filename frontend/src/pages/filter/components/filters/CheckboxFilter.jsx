import { useState } from 'react';
import { FaSearch } from 'react-icons/fa';

const CheckboxFilter = ({ filter, selectedValues = [], onChange }) => {
    const [searchQuery, setSearchQuery] = useState('');

    const handleToggle = (value) => {
        let newValues;
        if (selectedValues.includes(value)) {
            newValues = selectedValues.filter(v => v !== value);
        } else {
            newValues = [...selectedValues, value];
        }
        onChange(newValues);
    };

    // Filter options based on search query
    const filteredOptions = filter.options.filter(option =>
        option.label.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Show search if configured in filter settings
    const showSearch = filter.showSearch === true;

    return (
        <div className="space-y-2">
            {/* Search Input */}
            {showSearch && (
                <div className="relative mb-3">
                    <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs" />
                    <input
                        type="text"
                        placeholder={`Search ${filter.displayName.toLowerCase()}...`}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
            )}

            {/* Checkbox Options */}
            <div className="space-y-1 max-h-64 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
                {filteredOptions.length > 0 ? (
                    filteredOptions.map((option, index) => {
                        const isSelected = selectedValues.includes(option.value);

                        return (
                            <label
                                key={option._id || index}
                                className={`flex items-center gap-3 cursor-pointer p-2 rounded-lg transition-all duration-200 border ${isSelected
                                    ? 'bg-blue-50 border-blue-200'
                                    : 'border-transparent hover:bg-gray-50'
                                    }`}
                            >
                                <input
                                    type="checkbox"
                                    checked={isSelected}
                                    onChange={() => handleToggle(option.value)}
                                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                />
                                <span className={`text-sm ${isSelected ? 'text-blue-700 font-medium' : 'text-gray-700'}`}>
                                    {option.label}
                                </span>
                            </label>
                        );
                    })
                ) : (
                    <div className="text-sm text-gray-500 text-center py-4">
                        No options found
                    </div>
                )}
            </div>

            {/* Selected count */}
            {selectedValues.length > 0 && (
                <div className="text-xs text-blue-600 font-medium pt-2 border-t border-gray-100">
                    {selectedValues.length} selected
                </div>
            )}
        </div>
    );
};

export default CheckboxFilter;
