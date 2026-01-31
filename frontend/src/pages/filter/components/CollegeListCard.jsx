import {
    FaStar,
    FaMapMarkerAlt,
    FaRupeeSign,
    FaUniversity,
    FaArrowRight
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const CollegeListCard = ({ college }) => {
    const imageUrl = college.logo || college.image || '/placeholder-college.jpg';
    const locationText = [college.location?.city, college.location?.state]
        .filter(Boolean)
        .join(', ');
    const feesMin = college.fees?.min;
    const feesMax = college.fees?.max;
    const hasFees = typeof feesMin === 'number' || typeof feesMax === 'number';
    const hasRating = typeof college.rating === 'number' && college.rating > 0;

    return (
        <Link
            to={`/college/${college._id}`}
            className="group block bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
        >
            <div className="flex flex-col md:flex-row">
                {/* Image / Logo Section */}
                <div className="relative w-full md:w-52 h-44 md:h-auto flex-shrink-0 bg-gray-50 flex items-center justify-center p-4">
                    <img
                        src={imageUrl}
                        alt={college.name}
                        loading="lazy"
                        className="max-h-24 md:max-h-28 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                    />

                    {/* Rating Badge */}
                    {hasRating && (
                        <div className="absolute top-3 left-3 flex items-center gap-1 bg-white text-emerald-700 px-2 py-1 rounded-md text-xs font-bold shadow border">
                            <FaStar className="text-yellow-500 text-[10px]" />
                            {college.rating.toFixed(1)}
                        </div>
                    )}

                    {/* Ownership Badge */}
                    {college.ownership && (
                        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-white text-gray-700 px-2 py-1 rounded-md text-xs font-semibold shadow border">
                            <FaUniversity className="text-blue-500 text-[10px]" />
                            {college.ownership}
                        </div>
                    )}
                </div>

                {/* Content Section */}
                <div className="flex-1 p-5 md:p-6 flex flex-col justify-between">
                    <div>
                        <div className="flex items-start justify-between gap-3 mb-2">
                            <h3 className="text-lg md:text-xl font-bold text-gray-900 leading-snug group-hover:text-[#0B3C5D] transition-colors line-clamp-2">
                                {college.name}
                            </h3>

                            <span className="hidden md:flex items-center justify-center w-9 h-9 rounded-full bg-blue-50 text-blue-600 opacity-0 group-hover:opacity-100 transition">
                                <FaArrowRight />
                            </span>
                        </div>

                        {locationText && (
                            <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-3">
                                <FaMapMarkerAlt className="text-red-400" />
                                {locationText}
                            </div>
                        )}

                        {/* Info Pills */}
                        <div className="flex flex-wrap gap-2 mb-4">
                            {typeof college.coursesOffered === 'number' && (
                                <span className="px-3 py-1.5 text-xs font-semibold rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                                    {college.coursesOffered} Courses
                                </span>
                            )}

                            {hasFees && (
                                <span className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                                    <FaRupeeSign className="text-[10px]" />
                                    {typeof feesMin === 'number' ? feesMin.toLocaleString() : '0'} –
                                    {typeof feesMax === 'number' ? feesMax.toLocaleString() : '0'}
                                </span>
                            )}

                            {college.established && (
                                <span className="px-3 py-1.5 text-xs font-semibold rounded-full bg-amber-50 text-amber-700 border border-amber-100">
                                    Est. {college.established}
                                </span>
                            )}
                        </div>

                        {/* Specializations */}
                        {Array.isArray(college.specializations) &&
                            college.specializations.length > 0 && (
                                <div className="hidden md:flex flex-wrap gap-2">
                                    {college.specializations.slice(0, 3).map((spec, i) => (
                                        <span
                                            key={i}
                                            className="text-xs text-gray-600 bg-gray-50 border border-gray-200 px-2 py-1 rounded-md"
                                        >
                                            {spec}
                                        </span>
                                    ))}
                                    {college.specializations.length > 3 && (
                                        <span className="text-xs text-gray-400 self-center">
                                            +{college.specializations.length - 3} more
                                        </span>
                                    )}
                                </div>
                            )}
                    </div>

                    {/* Mobile CTA */}
                    <div className="md:hidden mt-4 pt-4 border-t border-gray-100">
                        <span className="block text-center py-2.5 bg-[#0B3C5D] text-white text-sm font-semibold rounded-lg">
                            View Details
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default CollegeListCard;
