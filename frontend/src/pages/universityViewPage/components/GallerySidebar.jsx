import { useState } from 'react';
import { FaImage } from 'react-icons/fa';

const GallerySidebar = ({ images, onImageClick }) => {
    const [expandedGallery, setExpandedGallery] = useState(false);

    if (!images || images.length === 0) {
        return (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
                <h2 className="text-lg font-extrabold text-[#0B3C5D] mb-4 flex items-center">
                    <FaImage className="mr-2 text-[#0B3C5D]" />
                    Gallery
                </h2>
                <div className="text-center py-4 text-gray-500 text-sm">
                    <FaImage className="mx-auto text-3xl mb-2 text-gray-300" />
                    <p>No gallery images available</p>
                </div>
            </div>
        );
    }

    const displayImages = expandedGallery ? images : images.slice(0, 4);

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
            <h2 className="text-lg font-extrabold text-[#0B3C5D] mb-4 flex items-center">
                <FaImage className="mr-2 text-[#0B3C5D]" />
                Gallery
            </h2>
            <div className="grid grid-cols-2 gap-3 mb-2">
                {displayImages.map((image, index) => {
                    if (!expandedGallery && index === 3 && images.length > 4) {
                        return (
                            <div
                                key={index}
                                className="relative rounded-xl overflow-hidden cursor-pointer shadow-sm border border-gray-200"
                                onClick={() => setExpandedGallery(true)}
                            >
                                <img
                                    src={image}
                                    alt={`Gallery ${index + 1}`}
                                    className="w-full h-32 object-cover"
                                />
                                <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
                                    <span className="text-white text-2xl font-bold">+{images.length - 3}</span>
                                </div>
                            </div>
                        );
                    }
                    return (
                        <div
                            key={index}
                            className="rounded-xl overflow-hidden cursor-pointer shadow-sm border border-gray-200"
                            onClick={() => onImageClick(index)}
                        >
                            <img
                                src={image}
                                alt={`Gallery ${index + 1}`}
                                className="w-full h-32 object-cover hover:opacity-90 transition"
                            />
                        </div>
                    );
                })}
            </div>
            {expandedGallery && images.length > 4 && (
                <div className="text-center mt-3">
                    <button
                        className="text-[#0B3C5D] text-sm font-semibold hover:underline"
                        onClick={() => setExpandedGallery(false)}
                    >
                        Show Less
                    </button>
                </div>
            )}
        </div>
    );
};

export default GallerySidebar;
