import { FaImage } from 'react-icons/fa';

const PhotosSection = ({ photos, loading, onPhotoClick }) => {
    if (loading) {
        return (
            <div className="bg-white rounded-lg p-6">
                <div className="flex justify-center items-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
            </div>
        );
    }

    if (!photos || photos.length === 0) {
        return (
            <div className="bg-white rounded-lg p-6">
                <h2 className="text-xl sm:text-2xl font-semibold mb-4">Photos</h2>
                <div className="text-center py-8 text-gray-500">
                    <FaImage className="mx-auto mb-4 text-gray-400" size={48} />
                    <p>No photos available at the moment.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-lg p-6">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4">Photos</h2>
            <div className="space-y-4">
                {photos.map((category, categoryIndex) => (
                    <div key={categoryIndex} className="bg-white border rounded p-3">
                        <div className="font-semibold mb-2">{category.category || 'Gallery'}</div>
                        {category.photos && category.photos.length > 0 ? (
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                                {category.photos.map((photo, photoIndex) => (
                                    <img
                                        key={photoIndex}
                                        src={photo.src || photo}
                                        alt={photo.alt || `Photo ${photoIndex + 1}`}
                                        className="rounded h-24 sm:h-32 w-full object-cover cursor-pointer hover:opacity-90 transition-opacity"
                                        onClick={() => onPhotoClick(categoryIndex * 100 + photoIndex)}
                                        onError={(e) => {
                                            e.target.src = 'https://via.placeholder.com/200x150/cccccc/666666?text=Photo';
                                        }}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-4 text-gray-500">
                                <FaImage className="mx-auto mb-2 text-gray-400" size={24} />
                                <p className="text-sm">No photos available for this category</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PhotosSection;
