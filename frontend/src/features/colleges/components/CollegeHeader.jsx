import { useState, useEffect } from 'react';
import { FaMapMarkerAlt, FaStar, FaDirections, FaCheckCircle, FaAward, FaGraduationCap, FaEye, FaHeart, FaBalanceScale, FaDownload } from 'react-icons/fa';
import { MdCalendarToday, MdSchool, MdVisibility, MdWork, MdClose } from 'react-icons/md';
import { HiAcademicCap } from 'react-icons/hi';

const CollegeHeader = ({ college, onDownloadClick }) => {
    const [showAllPhotos, setShowAllPhotos] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const getGalleryImages = () => {
        const images = [];

        // Add hero background if available
        if (college?.heroBackground) {
            images.push(college.heroBackground);
        } else if (college?.logo) {
            images.push(college.logo);
        }

        // Add media gallery images
        if (college?.mediaGallery && college.mediaGallery.length > 0) {
            const galleryImages = college.mediaGallery
                .filter(item => item.type === 'image' && item.src)
                .map(item => item.src);

            galleryImages.forEach(img => {
                if (!images.includes(img)) {
                    images.push(img);
                }
            });
        }

        return images;
    };

    const galleryImages = getGalleryImages();
    const mainImage = galleryImages[0];
    const gridImages = galleryImages.slice(1, 5);


    return (
        <>
            {/* Sticky Header - Only on Tablet and Desktop */}
            <div className="md:sticky md:top-[60px] md:z-40 bg-gradient-to-b from-white to-gray-50 shadow-md border-b border-gray-100">
                <div className={`container mx-auto px-2 max-w-7xl transition-all duration-300 ${isScrolled ? 'py-3' : 'py-5'}`}>
                    {/* Compact Header */}
                    <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                            {/* Logo - hidden when scrolled */}
                            <div className={`bg-white rounded-2xl border-2 border-gray-200 shadow-md flex items-center justify-center overflow-hidden transition-all duration-300 ${isScrolled ? 'w-0 h-0 opacity-0' : 'w-20 h-20 opacity-100'}`}>
                                {college?.logo ? (
                                    <img src={college.logo} alt="Logo" className="w-full h-full object-contain p-2" />
                                ) : (
                                    <div className="text-slate-700 font-bold text-xl">
                                        {college?.name?.substring(0, 2).toUpperCase() || 'CL'}
                                    </div>
                                )}
                            </div>

                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <h1 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
                                        {college?.name || 'College Name'}
                                    </h1>
                                    {college?.rating >= 4 && (
                                        <span className="px-3 py-1 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold rounded-full shadow-md">
                                            FEATURED
                                        </span>
                                    )}
                                </div>
                                {/* Location details - hidden when scrolled */}
                                <div className={`flex flex-wrap items-center gap-3 text-sm transition-all duration-300 overflow-hidden ${isScrolled ? 'max-h-0 opacity-0' : 'max-h-20 opacity-100'}`}>
                                    <div className="flex items-center gap-1.5 text-gray-700">
                                        <FaMapMarkerAlt className="text-blue-600" />
                                        <span className="font-medium">{college?.location?.city}, {college?.location?.state}</span>
                                    </div>
                                    <div className="h-4 w-px bg-gray-300"></div>
                                    <button
                                        onClick={() => {
                                            if (college?.latitude && college?.longitude) {
                                                window.open(`https://www.google.com/maps/dir/?api=1&destination=${college.latitude},${college.longitude}`, '_blank');
                                            }
                                        }}
                                        className="flex items-center gap-1.5 bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-all text-xs font-semibold shadow-sm hover:shadow-md"
                                    >
                                        <FaDirections />
                                        <span>Get Direction</span>
                                    </button>
                                    <div className="flex items-center gap-1.5  text-white px-3 py-1.5 rounded-lg shadow-md">
                                        <FaStar className="text-amber-400" />
                                        <span className="font-bold text-black text-sm">{college?.rating?.toFixed(1) || '0.0'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons - Right Side */}
                        <div className="flex items-center gap-2">
                            <button className="flex items-center gap-2 px-4 py-2.5 bg-white border-2 border-gray-200 rounded-xl hover:bg-gray-50 hover:border-red-400 hover:text-red-600 transition-all text-sm font-semibold text-gray-700 shadow-sm hover:shadow-md group">
                                <FaHeart className="text-base group-hover:scale-110 transition-transform" />
                                <span className="hidden md:inline">Save</span>
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2.5 bg-white border-2 border-gray-200 rounded-xl hover:bg-gray-50 hover:border-blue-400 hover:text-blue-600 transition-all text-sm font-semibold text-gray-700 shadow-sm hover:shadow-md group">
                                <FaBalanceScale className="text-base group-hover:scale-110 transition-transform" />
                                <span className="hidden md:inline">Compare</span>
                            </button>
                            <button
                                onClick={onDownloadClick}
                                className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all text-sm font-semibold shadow-md hover:shadow-lg"
                            >
                                <FaDownload className="text-base" />
                                <span>Brochure</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Gallery and Stats Section */}
            <div className="bg-gradient-to-b from-gray-50 to-white">
                <div className="container mx-auto px-4 max-w-7xl py-6">
                    {/* Compact Gallery */}
                    <div className="mb-6">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                            <div className="md:col-span-2 relative group cursor-pointer rounded-2xl overflow-hidden h-56 md:h-72 bg-slate-100 shadow-lg hover:shadow-2xl transition-shadow duration-300">
                                <img
                                    src={mainImage}
                                    alt="Campus"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <button
                                    onClick={() => setShowAllPhotos(true)}
                                    className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm text-slate-900 px-4 py-2 rounded-xl text-sm font-bold hover:bg-white transition-all flex items-center gap-2 shadow-lg hover:shadow-xl"
                                >
                                    <MdVisibility className="text-lg" />
                                    View All
                                </button>
                            </div>

                            <div className="md:col-span-2 grid grid-cols-2 gap-3">
                                {gridImages.map((img, index) => (
                                    <div
                                        key={index}
                                        className="relative group cursor-pointer rounded-xl overflow-hidden h-28 md:h-[calc(50%-6px)] bg-slate-100 shadow-md hover:shadow-xl transition-shadow duration-300"
                                        onClick={() => setShowAllPhotos(true)}
                                    >
                                        <img
                                            src={img}
                                            alt={`Gallery ${index + 1}`}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>


                    {/* Stats Cards */}
<div className="grid grid-cols-2 md:grid-cols-7 gap-4">

    {/* Ownership Type */}
    <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-3 border border-indigo-200">
        <div className="flex items-center gap-3">
            <div className="bg-white rounded-full p-2 shadow-sm">
                <FaCheckCircle className="text-2xl text-indigo-600" />
            </div>
            <h3 className="text-lg font-bold text-indigo-900">
                {college?.ownership || 'Private'}
            </h3>
        </div>
        <p className="text-indigo-700 text-xs font-medium mt-1 text-center">
            Type
        </p>
    </div>

    {/* Established Year */}
    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-3 border border-blue-200">
        <div className="flex items-center gap-3">
            <div className="bg-white rounded-full p-2 shadow-sm">
                <MdCalendarToday className="text-2xl text-blue-600" />
            </div>
            <h3 className="text-lg font-bold text-blue-900">
                {college?.established || 'N/A'}
            </h3>
        </div>
        <p className="text-blue-700 text-xs font-medium mt-1 text-center">
            Established Year
        </p>
    </div>

    {/* Scholarship */}
    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-3 border border-green-200">
        <div className="flex items-center gap-3">
            <div className="bg-white rounded-full p-2 shadow-sm">
                <FaGraduationCap className="text-2xl text-green-600" />
            </div>
            <h3 className="text-lg font-bold text-green-900">
                {college?.features?.scholarship ? 'Yes' : 'No'}
            </h3>
        </div>
        <p className="text-green-700 text-xs font-medium mt-1 text-center">
            Scholarship
        </p>
    </div>

    {/* Clicks */}
    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-3 border border-purple-200">
        <div className="flex items-center gap-3">
            <div className="bg-white rounded-full p-2 shadow-sm">
                <FaEye className="text-2xl text-purple-600" />
            </div>
            <h3 className="text-lg font-bold text-purple-900">
                {college?.clicks?.toLocaleString() || '0'}
            </h3>
        </div>
        <p className="text-purple-700 text-xs font-medium mt-1 text-center">
            Clicks
        </p>
    </div>

    {/* Courses */}
    <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-3 border border-orange-200">
        <div className="flex items-center gap-3">
            <div className="bg-white rounded-full p-2 shadow-sm">
                <MdSchool className="text-2xl text-orange-600" />
            </div>
            <h3 className="text-lg font-bold text-orange-900">
                {college?.coursesOffered || '0'}
            </h3>
        </div>
        <p className="text-orange-700 text-xs font-medium mt-1 text-center">
            Courses
        </p>
    </div>

</div>


                </div>
            </div>

            {/* Modal */}
            {showAllPhotos && (
                <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
                    <div className="max-w-7xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6 sticky top-0 bg-black/95 py-4 z-10">
                            <div>
                                <h2 className="text-2xl font-bold text-white">Photo Gallery</h2>
                                <p className="text-sm text-gray-400">{galleryImages.length} photos</p>
                            </div>
                            <button
                                onClick={() => setShowAllPhotos(false)}
                                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-all"
                            >
                                <MdClose className="text-xl text-white" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {galleryImages.map((img, index) => (
                                <div key={index} className="relative group rounded-xl overflow-hidden bg-slate-800">
                                    <img
                                        src={img}
                                        alt={`Gallery ${index + 1}`}
                                        className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default CollegeHeader;
