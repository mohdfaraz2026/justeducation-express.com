import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { streamsAPI } from '../../../services/api';
import { featuredColleges } from '../../../data/colleges';
import { SearchBar } from '../../../shared/components/ui';
import CollegeCard from '../components/featuredColleges/CollegeCard';
import { EducationHubsSection } from '../components/educationHubs';

const HomePage = () => {
    const [streams, setStreams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchStreams();
    }, []);

    const fetchStreams = async () => {
        try {
            const response = await streamsAPI.getAll();
            setStreams(response.data.data);
        } catch (err) {
            setError('Failed to load streams. Please make sure the backend server is running.');
            console.error('Error fetching streams:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section with Search */}
            <section className="bg-gradient-to-br from-[#0B3C5D] to-[#0F4D73] py-12 md:py-16">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-3 leading-tight">
                            Find Your Perfect College in India
                        </h1>
                        <p className="text-sm md:text-base text-blue-100 max-w-2xl mx-auto">
                            Discover verified colleges across 20 streams with ratings, reviews, and course details
                        </p>
                    </div>
                    <SearchBar />
                </div>
            </section>

            {/* Education Hubs Section */}
            <EducationHubsSection />

            {/* Explore Streams - Enhanced Design */}
            <section id="streams" className="py-12 md:py-16 bg-gradient-to-br from-gray-50 via-blue-50 to-orange-50 relative overflow-hidden">
                {/* Decorative Background Elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
                    <div className="text-center mb-12">
                        <div className="inline-block mb-4">
                            <span className="px-4 py-2 bg-gradient-to-r from-orange-100 to-blue-100 text-[#0B3C5D] rounded-full text-sm font-semibold border-2 border-[#F57C00]">
                                {streams.length} Streams Available
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-[#0B3C5D] mb-4">
                            Explore Streams
                        </h2>
                        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                            Choose from India's most popular education streams
                        </p>

                        {/* Decorative Elements */}
                        <div className="flex items-center justify-center gap-4 mt-6">
                            <div className="h-1 w-24 bg-gradient-to-r from-transparent via-[#F57C00] to-[#F57C00] rounded-full"></div>
                            <div className="text-4xl">🎓</div>
                            <div className="h-1 w-24 bg-gradient-to-l from-transparent via-[#0B3C5D] to-[#0B3C5D] rounded-full"></div>
                        </div>
                    </div>

                    {/* Loading State */}
                    {loading && (
                        <div className="text-center py-12">
                            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#F57C00]"></div>
                            <p className="mt-4 text-gray-600">Loading streams...</p>
                        </div>
                    )}

                    {/* Error State */}
                    {error && (
                        <div className="text-center py-12">
                            <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
                                <p className="text-red-600 mb-2">{error}</p>
                                <button
                                    onClick={fetchStreams}
                                    className="mt-4 px-4 py-2 bg-[#F57C00] text-white rounded-lg hover:bg-[#E67300] transition-colors"
                                >
                                    Try Again
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Streams Grid */}
                    {!loading && !error && streams.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                            {streams.map((stream) => {
                                // Generate SEO-friendly slug from stream ID
                                const streamSlug = stream.id || stream.name.toLowerCase().replace(/\s+/g, '-');

                                return (
                                    <div
                                        key={stream.id}
                                        className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 hover:border-blue-500"
                                    >
                                        {/* Simple Header - Make clickable */}
                                        <Link to={`/${streamSlug}-colleges`} className="block">
                                            <div className="bg-gray-50 border-l-4 border-blue-600 p-5">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-3xl">{stream.icon || '🎓'}</span>
                                                    <div>
                                                        <h3 className="text-lg font-bold text-gray-800">{stream.name}</h3>
                                                        <div className="flex items-center gap-1 text-sm text-gray-600 mt-1">
                                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                                            </svg>
                                                            <span>{stream.totalColleges} Colleges</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>

                                        {/* Content */}
                                        <div className="p-5">
                                            {/* Sub-Streams - Clickable Course Links */}
                                            {stream.subStreams && stream.subStreams.length > 0 && (
                                                <div className="mb-4">
                                                    <div className="space-y-1.5">
                                                        {stream.subStreams.slice(0, 4).map((subStream, index) => {
                                                            const courseSlug = subStream.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                                                            return (
                                                                <Link
                                                                    key={index}
                                                                    to={`/${streamSlug}-colleges/${courseSlug}`}
                                                                    onClick={(e) => e.stopPropagation()}
                                                                    className="flex items-center gap-2 text-sm text-gray-700 hover:text-blue-600 hover:translate-x-1 transition-all"
                                                                >
                                                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0"></div>
                                                                    <span>{subStream.name}</span>
                                                                </Link>
                                                            );
                                                        })}
                                                        {stream.subStreams.length > 4 && (
                                                            <Link
                                                                to={`/${streamSlug}-colleges`}
                                                                className="text-sm text-blue-600 font-medium pl-3.5 hover:underline"
                                                            >
                                                                +{stream.subStreams.length - 4} more
                                                            </Link>
                                                        )}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Explore Button */}
                                            <Link to={`/${streamSlug}-colleges`} className="flex items-center justify-between pt-4 border-t border-gray-200">
                                                <span className="text-sm font-semibold text-blue-600">
                                                    View Colleges
                                                </span>
                                                <svg className="w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {/* No Streams Message */}
                    {!loading && !error && streams.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-gray-600 mb-4">No streams available yet.</p>
                            <p className="text-sm text-gray-500">Please add streams through the admin panel.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Featured Colleges Section */}
            <section className="py-12 md:py-16 bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-[#0B3C5D] mb-3">
                            Featured Colleges
                        </h2>
                        <p className="text-base text-gray-600">
                            Top-rated institutions across India
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {featuredColleges.map((college) => (
                            <CollegeCard key={college.id} college={college} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
