import { FaSearch } from 'react-icons/fa';

const TextFilter = ({ filter, value, onChange }) => {
    const placeholder = filter.config?.placeholder || `Search ${filter.displayName.toLowerCase()}...`;

    return (
        <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
            <input
                type="text"
                placeholder={placeholder}
                value={value || ''}
                onChange={(e) => onChange(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder:text-gray-400 text-gray-700"
            />
        </div>
    );
};

export default TextFilter;
