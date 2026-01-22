import { useParams, Link, Navigate } from 'react-router-dom';
import { streams } from '../../../data/streams';

const StreamDetail = () => {
    const { streamId } = useParams();
    const stream = streams.find(s => s.id === streamId);

    // If stream not found, redirect to home
    if (!stream) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            {/* Breadcrumb */}
            <div className="bg-white border-b border-slate-200 shadow-sm">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-5">
                    <div className="flex items-center space-x-3 text-sm">
                        <Link to="/" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">
                            Home
                        </Link>
                        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                        <span className="text-slate-600 font-medium">Streams</span>
                        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                        <span className="text-slate-900 font-bold">{stream.name}</span>
                    </div>
                </div>
            </div>

            {/* Header Section */}
            <section className={`bg-gradient-to-br ${stream.gradient} py-16 md:py-20`}>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center text-white">
                        <div className="text-7xl mb-6 animate-fade-in-up">{stream.icon}</div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
                            {stream.name}
                        </h1>
                        <p className="text-lg md:text-xl mb-8 opacity-95 animate-fade-in-up">
                            {stream.description}
                        </p>
                        <div className="flex items-center justify-center space-x-2 text-2xl font-semibold animate-fade-in-up">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                            <span>{stream.totalColleges.toLocaleString()} Colleges Available</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Highlights Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-12 text-center">Key Highlights</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                        {stream.highlights.map((highlight, index) => (
                            <div
                                key={index}
                                className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 shadow-lg hover-lift text-center border-2 border-white"
                            >
                                <div className={`w-16 h-16 bg-gradient-to-br ${stream.gradient} rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-md`}>
                                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <p className="text-slate-800 font-bold leading-relaxed">{highlight}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Colleges Section */}
            <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-5">
                            Featured Colleges
                        </h2>
                        <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                            Explore top-rated institutions offering {stream.name.toLowerCase()} programs
                        </p>
                    </div>

                    <div className="max-w-6xl mx-auto space-y-6">
                        {stream.featuredColleges.map((college, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden hover-lift border-2 border-slate-100"
                            >
                                <div className="flex flex-col md:flex-row items-center p-8 md:p-10 gap-6">
                                    {/* College Number Badge */}
                                    <div className={`flex-shrink-0 w-20 h-20 bg-gradient-to-br ${stream.gradient} rounded-2xl flex items-center justify-center text-white text-3xl font-extrabold shadow-lg`}>
                                        {index + 1}
                                    </div>

                                    {/* College Info */}
                                    <div className="flex-grow text-center md:text-left mb-4 md:mb-0">
                                        <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">
                                            {college.name}
                                        </h3>
                                        <div className="flex items-center justify-center md:justify-start text-slate-600">
                                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            <span className="text-sm md:text-base">{college.location}</span>
                                        </div>
                                    </div>

                                    {/* Rating */}
                                    <div className="flex items-center space-x-2 bg-gradient-to-br from-yellow-50 to-orange-50 px-4 py-2 rounded-lg">
                                        <svg className="w-6 h-6 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                        </svg>
                                        <span className="text-xl font-bold text-slate-900">{college.rating}</span>
                                    </div>

                                    {/* View Details Button */}
                                    <button className={`flex-shrink-0 px-8 py-3.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-bold rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 hover:from-blue-600 hover:to-purple-700`}>
                                        View Details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Load More Button */}
                    <div className="text-center mt-16">
                        <button className="px-10 py-4 bg-white text-blue-600 text-base font-bold rounded-xl shadow-lg hover:shadow-2xl border-2 border-blue-600 hover:bg-blue-50 transition-all duration-300 transform hover:scale-105">
                            Load More Colleges
                        </button>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={`bg-gradient-to-br ${stream.gradient} py-16`}>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center text-white">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">
                            Ready to Begin Your Journey?
                        </h2>
                        <p className="text-lg md:text-xl mb-8 opacity-95">
                            Explore all colleges in {stream.name} and take the first step toward your dream career
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                                View All Colleges
                            </button>
                            <Link
                                to="/"
                                className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300"
                            >
                                Back to Home
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default StreamDetail;
