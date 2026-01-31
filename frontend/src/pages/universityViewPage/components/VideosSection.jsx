const VideosSection = ({ videos, loading }) => {
    if (loading) {
        return (
            <div className="bg-white rounded-lg p-6">
                <div className="flex justify-center items-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
            </div>
        );
    }

    if (!videos || videos.length === 0) {
        return (
            <div className="bg-white rounded-lg p-6">
                <h2 className="text-xl sm:text-2xl font-semibold mb-4">Videos</h2>
                <div className="text-center py-8 text-gray-500">
                    <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                    </svg>
                    <p>No videos available at the moment.</p>
                </div>
            </div>
        );
    }

    const getYouTubeEmbedUrl = (url) => {
        if (!url) return '';
        if (url.includes('youtube.com/embed/')) return url;
        if (url.includes('youtube.com/watch?v=')) {
            const videoId = url.split('v=')[1]?.split('&')[0];
            return `https://www.youtube.com/embed/${videoId}`;
        }
        if (url.includes('youtu.be/')) {
            const videoId = url.split('youtu.be/')[1]?.split('?')[0];
            return `https://www.youtube.com/embed/${videoId}`;
        }
        return url;
    };

    return (
        <div className="bg-white rounded-lg p-6">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4">Videos</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {videos.map((video, index) => (
                    <div key={index} className="bg-white border rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="aspect-video bg-gray-100 rounded-lg mb-3 relative overflow-hidden">
                            {video.link || video.url ? (
                                <iframe
                                    src={getYouTubeEmbedUrl(video.link || video.url)}
                                    title={video.title || `Video ${index + 1}`}
                                    className="w-full h-full rounded-lg"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                            ) : (
                                <div className="flex items-center justify-center h-full">
                                    <div className="text-center">
                                        <svg className="w-12 h-12 text-gray-400 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                                        </svg>
                                        <p className="text-sm text-gray-500">Video Preview</p>
                                    </div>
                                </div>
                            )}
                        </div>
                        {video.title && (
                            <h3 className="font-semibold text-sm mb-2 line-clamp-2">{video.title}</h3>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default VideosSection;
