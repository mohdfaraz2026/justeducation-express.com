import React from 'react';
import { ChevronRight } from 'lucide-react';

const CourseCategories = ({ categories, activeCategory, onCategoryChange }) => {
    return (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 sticky top-4">
            <h3 className="text-lg font-bold text-[#0B3C5D] mb-4">Course Categories</h3>
            <div className="space-y-2">
                {/* All Courses Option */}
                <button
                    onClick={() => onCategoryChange(null)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 ${activeCategory === null
                            ? 'bg-[#F57C00] text-white shadow-md'
                            : 'hover:bg-gray-50 text-gray-700'
                        }`}
                >
                    <div className="flex items-center justify-between">
                        <span className="font-medium">All Courses</span>
                        <ChevronRight className={`w-4 h-4 ${activeCategory === null ? 'text-white' : 'text-gray-400'}`} />
                    </div>
                </button>

                {/* Category List */}
                {categories.map((category) => (
                    <button
                        key={category.id}
                        onClick={() => onCategoryChange(category.id)}
                        className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 ${activeCategory === category.id
                                ? 'bg-[#F57C00] text-white shadow-md'
                                : 'hover:bg-gray-50 text-gray-700'
                            }`}
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex-1">
                                <div className="font-medium">{category.name}</div>
                                {category.displayName && (
                                    <div className={`text-xs mt-0.5 ${activeCategory === category.id ? 'text-orange-100' : 'text-gray-500'
                                        }`}>
                                        {category.displayName}
                                    </div>
                                )}
                            </div>
                            <div className="flex items-center gap-2">
                                {category.courseCount > 0 && (
                                    <span className={`text-xs px-2 py-1 rounded-full ${activeCategory === category.id
                                            ? 'bg-white/20 text-white'
                                            : 'bg-gray-100 text-gray-600'
                                        }`}>
                                        {category.courseCount}
                                    </span>
                                )}
                                <ChevronRight className={`w-4 h-4 ${activeCategory === category.id ? 'text-white' : 'text-gray-400'
                                    }`} />
                            </div>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default CourseCategories;
