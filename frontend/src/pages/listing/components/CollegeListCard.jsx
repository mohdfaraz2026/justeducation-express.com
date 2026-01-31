import { Link } from 'react-router-dom';
import { FaStar, FaMapMarkerAlt, FaDownload, FaCheckCircle } from 'react-icons/fa';

const CollegeListCard = ({ college }) => {
    const formatFees = (min, max) => {
        if (min === max) return `₹${(min / 100000).toFixed(1)} L`;
        return `₹${(min / 100000).toFixed(1)} L - ${(max / 100000).toFixed(1)} L`;
    };

    const formatSalary = (salary) => {
        if (salary >= 100000) {
            return `₹${(salary / 100000).toFixed(1)} LPA`;
        }
        return `₹${salary.toLocaleString()}`;
    };

    const getOwnershipBadge = (ownership) => {
        const colors = {
            'Government': 'bg-green-100 text-green-800',
            'Private': 'bg-blue-100 text-blue-800',
            'Semi-Government': 'bg-purple-100 text-purple-800'
        };
        return colors[ownership] || 'bg-gray-100 text-gray-800';
    };

    return (
        <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-5 border border-gray-200">
            <div className="flex gap-4">
                {/* College Logo */}
                <div className="flex-shrink-0">
                    {college.logo ? (
                        <img
                            src={college.logo}
                            alt={college.name}
                            className="w-20 h-20 object-contain rounded-lg border border-gray-200"
                        />
                    ) : (
                        <div className="w-20 h-20 bg-gradient-to-br from-[#0B3C5D] to-[#F57C00] rounded-lg flex items-center justify-center text-white font-bold text-2xl">
                            {college.name.charAt(0)}
                        </div>
                    )}
                </div>

                {/* College Info */}
                <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <Link
                                to={`/college/${college._id}`}
                                className="text-lg font-semibold text-gray-900 hover:text-[#F57C00] transition-colors"
                            >
                                {college.name}
                            </Link>
                            <div className="flex items-center gap-2 mt-1">
                                <FaMapMarkerAlt className="text-gray-400 text-sm" />
                                <span className="text-sm text-gray-600">
                                    {college.location.city}, {college.location.state}
                                </span>
                                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs font-medium ${getOwnershipBadge(college.ownership)}`}>
                                    {college.ownership}
                                </span>
                            </div>
                        </div>

                        {/* Rating */}
                        <div className="text-right">
                            <div className="flex items-center gap-1 bg-green-600 text-white px-2 py-1 rounded">
                                <FaStar className="text-sm" />
                                <span className="font-semibold">{college.rating.toFixed(1)}</span>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">Overall Rating</p>
                        </div>
                    </div>

                    {/* Course Details */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3 pt-3 border-t border-gray-100">
                        <div>
                            <p className="text-xs text-gray-500 mb-1">Courses Offered</p>
                            <p className="font-semibold text-gray-900">{college.coursesOffered} Courses</p>
                        </div>

                        <div>
                            <p className="text-xs text-gray-500 mb-1">Exams Accepted</p>
                            <p className="font-semibold text-gray-900">
                                {college.examsAccepted?.slice(0, 2).join(', ')}
                                {college.examsAccepted?.length > 2 && ` +${college.examsAccepted.length - 2}`}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-gray-500 mb-1">Total Tuition Fees</p>
                            <p className="font-semibold text-gray-900">
                                {formatFees(college.fees.min, college.fees.max)}
                            </p>
                        </div>
                    </div>

                    {/* Placement Info */}
                    {college.placements?.medianSalary > 0 && (
                        <div className="mt-3 pt-3 border-t border-gray-100">
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <FaCheckCircle className="text-green-600" />
                                    <span className="text-sm text-gray-600">
                                        Median Salary: <span className="font-semibold text-gray-900">
                                            {formatSalary(college.placements.medianSalary)}
                                        </span>
                                    </span>
                                </div>
                                {college.placements.rating > 0 && (
                                    <div className="flex items-center gap-1">
                                        <FaStar className="text-yellow-500 text-sm" />
                                        <span className="text-sm font-semibold text-gray-900">
                                            {college.placements.rating.toFixed(1)}
                                        </span>
                                        <span className="text-xs text-gray-500">Placement Rating</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Specializations */}
                    {college.specializations && college.specializations.length > 0 && (
                        <div className="mt-3">
                            <p className="text-xs text-gray-500 mb-2">Top Specializations:</p>
                            <div className="flex flex-wrap gap-2">
                                {college.specializations.slice(0, 4).map((spec, index) => (
                                    <span
                                        key={index}
                                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                                    >
                                        {spec}
                                    </span>
                                ))}
                                {college.specializations.length > 4 && (
                                    <span className="px-2 py-1 text-[#F57C00] text-xs font-medium">
                                        +{college.specializations.length - 4} more
                                    </span>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3 mt-4">
                        <Link
                            to={`/college/${college._id}`}
                            className="px-4 py-2 bg-[#F57C00] text-white rounded-lg hover:bg-[#E67300] transition-colors text-sm font-medium"
                        >
                            View Details
                        </Link>
                        {college.brochureUrl && (
                            <a
                                href={college.brochureUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium flex items-center gap-2"
                            >
                                <FaDownload className="text-sm" />
                                Brochure
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CollegeListCard;
