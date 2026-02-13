import { useState, useRef, useEffect } from 'react';
import { FaChevronDown, FaSortAmountDown } from 'react-icons/fa';

const SortControls = ({ sortBy, order, onSortChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const options = [
        { label: 'Rating (High to Low)', value: 'rating', order: 'desc' },
        { label: 'Rating (Low to High)', value: 'rating', order: 'asc' },
        { label: 'Fees (Low to High)', value: 'fees.min', order: 'asc' },
        { label: 'Fees (High to Low)', value: 'fees.min', order: 'desc' },
        { label: 'Name (A-Z)', value: 'name', order: 'asc' },
    ];

    const currentOption = options.find(opt => opt.value === sortBy && opt.order === order) || options[0];

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (option) => {
        onSortChange(option.value, option.order);
        setIsOpen(false);
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:border-blue-400 hover:ring-2 hover:ring-blue-100 transition-all duration-200 group"
            >
                <span className="text-gray-500 group-hover:text-blue-600 transition-colors">
                    <FaSortAmountDown />
                </span>
                <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                    {currentOption.label}
                </span>
                <FaChevronDown className={`text-xs text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-100 rounded-xl shadow-xl z-50 py-1 animate-in fade-in zoom-in-95 duration-100 origin-top-right">
                    <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                        Sort By
                    </div>
                    {options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleSelect(option)}
                            className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between
                                ${currentOption.label === option.label
                                    ? 'bg-blue-50 text-blue-700 font-medium'
                                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                        >
                            {option.label}
                            {currentOption.label === option.label && (
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SortControls;
