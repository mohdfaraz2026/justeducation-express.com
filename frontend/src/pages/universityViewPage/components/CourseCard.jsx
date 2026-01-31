import React, { useState } from 'react';
import { Star, Bookmark, Download, GitCompare } from 'lucide-react';

const CourseCard = ({ course }) => {
    const [isBookmarked, setIsBookmarked] = useState(false);

    const formatFees = (fees) => {
        if (fees.min && fees.max) {
            return `₹${(fees.min / 1000).toFixed(1)}K - ${(fees.max / 1000).toFixed(1)}K`;
        }
        return `₹${(fees.min / 1000).toFixed(1)}K`;
    };

    const formatSalary = (salary) => {
        if (!salary) return 'N/A';
        return salary;
    };

    return (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                    <h3 className="text-lg font-bold text-[#0B3C5D] mb-2 hover:text-[#F57C00] cursor-pointer transition-colors">
                        {course.name}
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                        {course.rating && (
                            <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                <span className="font-semibold">{course.rating}</span>
                            </div>
                        )}
                        {course.duration && (
                            <>
                                <span className="text-gray-400">•</span>
                                <span>{course.duration}</span>
                            </>
                        )}
                    </div>
                </div>
                <button
                    onClick={() => setIsBookmarked(!isBookmarked)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    title="Bookmark"
                >
                    <Bookmark
                        className={`w-5 h-5 ${isBookmarked ? 'fill-[#F57C00] text-[#F57C00]' : 'text-gray-400'}`}
                    />
                </button>
            </div>

            {/* Course Details Grid */}
            <div className="grid grid-cols-2 gap-4 mb-4">
                {/* Seats Offered */}
                <div>
                    <p className="text-xs text-gray-500 mb-1">Seats Offered</p>
                    <p className="text-sm font-semibold text-gray-900">
                        {course.seatsOffered || 'N/A'}
                    </p>
                </div>

                {/* Exams Accepted */}
                <div>
                    <p className="text-xs text-gray-500 mb-1">Exams Accepted</p>
                    <p className="text-sm font-semibold text-gray-900">
                        {course.examsAccepted?.join(', ') || 'N/A'}
                    </p>
                </div>

                {/* Median Salary */}
                <div>
                    <p className="text-xs text-gray-500 mb-1">Median Salary</p>
                    <p className="text-sm font-semibold text-gray-900">
                        ₹{formatSalary(course.medianSalary)}
                    </p>
                </div>

                {/* Total Fees */}
                <div>
                    <p className="text-xs text-gray-500 mb-1">Total Tuition Fees</p>
                    <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-[#10B981]">
                            {formatFees(course.totalFees)}
                        </p>
                        {course.feeDetailsUrl && (
                            <a
                                href={course.feeDetailsUrl}
                                className="text-xs text-[#F57C00] hover:underline"
                            >
                                Get Fee Details
                            </a>
                        )}
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t border-gray-100">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700">
                    <GitCompare className="w-4 h-4" />
                    Compare
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#10B981] text-white rounded-lg hover:bg-[#059669] transition-colors text-sm font-medium">
                    <Download className="w-4 h-4" />
                    Brochure
                </button>
            </div>
        </div>
    );
};

export default CourseCard;
