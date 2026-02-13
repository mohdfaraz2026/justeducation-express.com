import { Link } from 'react-router-dom';
import RatingBadge from './RatingBadge';
// featured colleges card code
const CollegeCard = ({ college }) => {
    return (
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 hover:border-[#F57C00]">
            <div className="flex flex-col md:flex-row gap-4 p-5">
                {/* Image Gallery */}
                <div className="w-full md:w-44 flex-shrink-0">
                    <div className="relative h-36 md:h-full bg-gradient-to-br from-blue-100 to-orange-50 rounded-lg overflow-hidden">
                        {college.image ? (
                            <img src={college.image} alt={college.name} className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-5xl">
                                {college.icon || '🎓'}
                            </div>
                        )}
                        {college.verified && (
                            <div className="absolute top-2 right-2 bg-[#43A047] text-white px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1">
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                Verified
                            </div>
                        )}
                    </div>
                </div>

                {/* College Info */}
                <div className="flex-1 flex flex-col">
                    {/* Header */}
                    <div className="mb-3">
                        <div className="flex items-start justify-between gap-3 mb-2">
                            <h3 className="text-lg md:text-xl font-bold text-[#0B3C5D] leading-tight flex-1">
                                {college.name}
                            </h3>
                            <RatingBadge rating={college.rating} reviewCount={college.reviewCount} size="sm" />
                        </div>
                        <div className="flex items-center text-gray-600 text-xs gap-2">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span>{college.location}</span>
                        </div>
                    </div>

                    {/* Course Highlights */}
                    {college.courses && college.courses.length > 0 && (
                        <div className="mb-4">
                            <h4 className="text-xs font-semibold text-gray-700 mb-2 flex items-center gap-1.5">
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                                Course Highlights
                            </h4>
                            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
                                {college.courses.slice(0, 3).map((course, idx) => (
                                    <div key={idx} className="flex-shrink-0 bg-blue-50 border border-blue-200 rounded-lg px-3 py-2 min-w-[180px]">
                                        <div className="font-semibold text-xs text-[#0B3C5D]">{course.name}</div>
                                        <div className="text-xs text-gray-600 mt-0.5">
                                            {course.fees && <span className="font-medium text-[#F57C00]">₹{course.fees}</span>}
                                            {course.fees && course.duration && <span className="mx-1">•</span>}
                                            {course.duration && <span>{course.duration}</span>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-2 mt-auto">
                        <button className="flex-1 min-w-[120px] px-4 py-2 bg-[#0B3C5D] hover:bg-[#082A42] text-white font-semibold rounded-lg transition-colors duration-300 text-xs">
                            Send Enquiry
                        </button>
                        <button className="px-4 py-2 bg-white hover:bg-green-50 text-green-600 font-semibold rounded-lg border-2 border-green-600 transition-all duration-300 text-xs flex items-center gap-1.5">
                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            WhatsApp
                        </button>
                        <Link
                            to={`/college/${college.id}`}
                            className="px-4 py-2 bg-white hover:bg-orange-50 text-[#F57C00] font-semibold rounded-lg border-2 border-[#F57C00] transition-all duration-300 text-xs"
                        >
                            View Details
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CollegeCard;
