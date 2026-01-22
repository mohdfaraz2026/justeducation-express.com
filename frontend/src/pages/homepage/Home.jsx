import { Link } from 'react-router-dom';
import { streams } from '../../data/streams';
import { featuredColleges } from '../../data/colleges';
import SearchBar from '../../components/SearchBar';
import CollegeCard from '../../components/CollegeCard';
import { EducationHubsSection } from './homecomponents/educationHubs';

const Home = () => {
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

            {/* Trust Indicators */}
            <section className="py-6 bg-gray-50 border-b border-gray-200">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="text-center">
                            <div className="text-2xl md:text-3xl font-extrabold text-[#0B3C5D] mb-1">2.2K+</div>
                            <div className="text-xs text-gray-600 font-medium">Verified Colleges</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl md:text-3xl font-extrabold text-[#F57C00] mb-1">50K+</div>
                            <div className="text-xs text-gray-600 font-medium">Student Reviews</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl md:text-3xl font-extrabold text-[#00897B] mb-1">20</div>
                            <div className="text-xs text-gray-600 font-medium">Education Streams</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl md:text-3xl font-extrabold text-[#0B3C5D] mb-1">100%</div>
                            <div className="text-xs text-gray-600 font-medium">Free Access</div>
                        </div>
                    </div>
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
                                20 Streams Available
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
                            <div className="h-1 w-20 bg-gradient-to-r from-transparent to-[#F57C00] rounded-full"></div>
                            <div className="text-3xl">📚</div>
                            <div className="h-1 w-20 bg-gradient-to-l from-transparent to-[#0B3C5D] rounded-full"></div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
                        {streams.map((stream, index) => (
                            <Link
                                key={stream.id}
                                to={`/stream/${stream.id}`}
                                className="flex items-center p-3 md:p-4 bg-white rounded-lg shadow cursor-pointer hover:shadow-md transition-shadow"
                            >
                                <div className="w-10 h-10 md:w-12 md:h-12 mr-3 md:mr-4 flex-shrink-0">
                                    <img
                                        src={stream.image}
                                        alt={stream.name}
                                        className="w-full h-full object-cover rounded-lg"
                                    />
                                </div>
                                <div className="overflow-hidden">
                                    <h3 className="font-medium text-sm md:text-base truncate">{stream.name}</h3>
                                    <p className="text-xs md:text-sm text-gray-500">{stream.totalColleges} Colleges</p>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* View All Button */}
                    <div className="text-center mt-10">
                        <button className="px-8 py-3 bg-gradient-to-r from-[#0B3C5D] to-[#0F4D73] hover:from-[#082A42] hover:to-[#0B3C5D] text-white font-bold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 text-sm inline-flex items-center gap-2">
                            View All Streams
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </button>
                    </div>
                </div>
            </section>

            {/* Featured Colleges */}
            <section className="py-12 md:py-16 bg-gray-50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-2xl md:text-3xl font-extrabold text-[#0B3C5D] mb-1">
                                Top Rated Colleges
                            </h2>
                            <p className="text-sm text-gray-600">
                                Explore highly rated institutions across India
                            </p>
                        </div>
                        <Link
                            to="/colleges"
                            className="hidden md:inline-flex items-center gap-2 text-[#F57C00] hover:text-[#E67300] font-semibold transition-colors text-sm"
                        >
                            View All
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>

                    <div className="space-y-5">
                        {featuredColleges.map((college) => (
                            <CollegeCard key={college.id} college={college} />
                        ))}
                    </div>

                    <div className="text-center mt-8">
                        <Link
                            to="/colleges"
                            className="inline-flex items-center gap-2 px-8 py-3 bg-[#F57C00] hover:bg-[#E67300] text-white font-bold rounded-lg transition-colors duration-300 text-sm shadow-md"
                        >
                            View All Colleges
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-12 md:py-16 bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl md:text-3xl font-extrabold text-[#0B3C5D] mb-2">
                            Why Choose Just Education?
                        </h2>
                        <p className="text-sm text-gray-600">
                            Your trusted platform for college discovery
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center p-6 bg-blue-50 rounded-xl border-2 border-blue-100">
                            <div className="w-14 h-14 bg-[#0B3C5D] rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-extrabold text-[#0B3C5D] mb-2">Verified Information</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">All college data is regularly updated and verified for accuracy</p>
                        </div>

                        <div className="text-center p-6 bg-orange-50 rounded-xl border-2 border-orange-100">
                            <div className="w-14 h-14 bg-[#F57C00] rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-extrabold text-[#0B3C5D] mb-2">Ratings & Reviews</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">Real student reviews and ratings to help you make informed decisions</p>
                        </div>

                        <div className="text-center p-6 bg-teal-50 rounded-xl border-2 border-teal-100">
                            <div className="w-14 h-14 bg-[#00897B] rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-extrabold text-[#0B3C5D] mb-2">100% Free</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">Access all features without any subscription fees or hidden charges</p>
                        </div>
                    </div>
                </div>
            </section>




        </div>
    );
};

export default Home;
