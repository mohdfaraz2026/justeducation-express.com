import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, MapPin, GraduationCap, BookOpen } from 'lucide-react';
//code college card on admin page 
const CollegeCard = ({ college }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/admin/colleges/${college._id}/edit`);
    };

    // Get first program or default values
    const firstProgram = college.programs?.[0] || {};

    // Count courses by category
    const categoryCount = {};
    college.programs?.forEach(p => {
        const cat = p.type?.toUpperCase() || 'OTHER';
        categoryCount[cat] = (categoryCount[cat] || 0) + 1;
    });
    const topCategories = Object.entries(categoryCount).slice(0, 3);

    return (
        <div
            onClick={handleClick}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 hover:border-[#F57C00] group overflow-hidden"
        >
            <div className="p-6">
                {/* Header Section */}
                <div className="flex items-start gap-4 mb-4">
                    {/* Logo */}
                    <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg flex items-center justify-center overflow-hidden border border-gray-200">
                        {college.logo ? (
                            <img
                                src={college.logo}
                                alt={college.name}
                                className="w-full h-full object-contain"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.nextSibling.style.display = 'flex';
                                }}
                            />
                        ) : null}
                        <Building2 className="w-8 h-8 text-gray-400" style={{ display: college.logo ? 'none' : 'block' }} />
                    </div>

                    {/* College Info */}
                    <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-[#0B3C5D] mb-1 group-hover:text-[#F57C00] transition-colors line-clamp-2">
                            {college.name}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                            <MapPin className="w-4 h-4 flex-shrink-0" />
                            <span className="truncate">
                                {college.location?.city}, {college.location?.state}
                            </span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${college.ownership === 'Government'
                                ? 'bg-green-100 text-green-700'
                                : college.ownership === 'Private'
                                    ? 'bg-blue-100 text-blue-700'
                                    : 'bg-purple-100 text-purple-700'
                                }`}>
                                {college.ownership}
                            </span>
                            {college.rating > 0 && (
                                <div className="flex items-center gap-1">
                                    <span className="text-yellow-500">★</span>
                                    <span className="text-sm font-semibold text-gray-700">{college.rating.toFixed(1)}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Courses Section */}
                <div className="border-t border-gray-100 pt-4">
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                            <BookOpen className="w-4 h-4 text-[#F57C00]" />
                            <span>Courses ({college.programs?.length || 0})</span>
                        </div>
                        {topCategories.length > 0 && (
                            <div className="flex gap-2 flex-wrap">
                                {topCategories.map(([cat, count]) => (
                                    <span key={cat} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                                        {cat}: {count}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Featured Program */}
                    {firstProgram.name && (
                        <div className="bg-gradient-to-r from-gray-50 to-white rounded-lg p-3 border border-gray-100">
                            <div className="flex items-start gap-2 mb-2">
                                <GraduationCap className="w-4 h-4 text-[#F57C00] flex-shrink-0 mt-0.5" />
                                <p className="text-sm font-semibold text-gray-800 line-clamp-2">
                                    {firstProgram.name}
                                </p>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-xs">
                                {firstProgram.duration && (
                                    <div>
                                        <span className="text-gray-500">Duration:</span>
                                        <span className="ml-1 font-semibold text-gray-700">{firstProgram.duration}</span>
                                    </div>
                                )}
                                {firstProgram.fees?.min && (
                                    <div>
                                        <span className="text-gray-500">Fee:</span>
                                        <span className="ml-1 font-semibold text-gray-700">₹{(firstProgram.fees.min / 1000).toFixed(0)}K</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {college.programs?.length > 1 && (
                        <p className="text-xs text-gray-500 mt-2 text-center">
                            +{college.programs.length - 1} more {college.programs.length - 1 === 1 ? 'program' : 'programs'}
                        </p>
                    )}
                </div>
            </div>

            {/* Hover Effect Indicator */}
            <div className="h-1 bg-gradient-to-r from-[#F57C00] to-[#E67300] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
        </div>
    );
};

export default CollegeCard;
