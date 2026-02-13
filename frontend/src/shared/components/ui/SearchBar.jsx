const SearchBar = ({ placeholder = "Search for colleges, streams...", showLocation = true }) => {
    return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-0 bg-white rounded-xl shadow-lg overflow-hidden border border-slate-200">
                {/* Location Selector */}
                {showLocation && (
                    <div className="flex items-center px-4 py-3 sm:py-4 border-b sm:border-b-0 sm:border-r border-slate-200 sm:w-56">
                        <svg className="w-5 h-5 text-slate-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <select className="flex-1 bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer">
                            <option>All India</option>
                            <option>Mumbai</option>
                            <option>Delhi</option>
                            <option>Bangalore</option>
                            <option>Pune</option>
                            <option>Hyderabad</option>
                            <option>Chennai</option>
                            <option>Kolkata</option>
                        </select>
                    </div>
                )}

                {/* Search Input */}
                <div className="flex items-center flex-1 px-4 py-3 sm:py-4">
                    <svg className="w-5 h-5 text-slate-400 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                        type="text"
                        placeholder={placeholder}
                        className="flex-1 bg-transparent text-sm text-slate-700 placeholder-slate-400 outline-none"
                    />
                </div>

                {/* Search Button */}
                <button className="px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <span className="hidden sm:inline">Search</span>
                </button>
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap items-center gap-3 mt-4 text-sm">
                <span className="text-slate-500 font-medium">Popular:</span>
                <a href="#" className="text-blue-600 hover:text-blue-700 font-medium transition-colors">Engineering</a>
                <span className="text-slate-300">|</span>
                <a href="#" className="text-blue-600 hover:text-blue-700 font-medium transition-colors">Medical</a>
                <span className="text-slate-300">|</span>
                <a href="#" className="text-blue-600 hover:text-blue-700 font-medium transition-colors">MBA</a>
                <span className="text-slate-300">|</span>
                <a href="#" className="text-blue-600 hover:text-blue-700 font-medium transition-colors">Law</a>
            </div>
        </div>
    );
};

export default SearchBar;
