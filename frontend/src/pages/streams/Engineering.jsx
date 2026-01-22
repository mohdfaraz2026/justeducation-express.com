import { Link } from 'react-router-dom';

const EngineeringStream = () => {
    return (
        <div className="min-h-screen bg-white">
            {/* Breadcrumb */}
            <div className="bg-white border-b border-gray-200 shadow-sm">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-4">
                    <div className="flex items-center space-x-2 text-sm">
                        <Link to="/" className="text-[#F57C00] hover:text-[#E67300] font-semibold">
                            Home
                        </Link>
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                        <span className="text-gray-600 font-medium">Streams</span>
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                        <span className="text-[#0B3C5D] font-bold">Engineering</span>
                    </div>
                </div>
            </div>

            {/* Hero Section */}
            <section className="bg-gradient-to-br from-[#0B3C5D] to-[#0F4D73] py-16 md:py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="text-center text-white">
                        <div className="text-6xl mb-6">⚙️</div>
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">
                            Engineering
                        </h1>
                        <p className="text-base md:text-lg text-blue-100 max-w-3xl mx-auto mb-6">
                            Explore engineering colleges offering B.Tech, M.Tech in various specializations like Computer Science, Mechanical, Civil, Electrical, and more.
                        </p>
                        <div className="inline-flex items-center gap-2 text-xl font-bold bg-white/20 px-6 py-3 rounded-lg">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                            <span>357 Colleges Available</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-16 md:py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="text-center">
                        <h2 className="text-2xl md:text-3xl font-extrabold text-[#0B3C5D] mb-4">
                            Engineering Colleges Coming Soon
                        </h2>
                        <p className="text-gray-600 mb-8">
                            We're working on bringing you detailed information about top engineering colleges.
                        </p>
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 px-8 py-3 bg-[#F57C00] hover:bg-[#E67300] text-white font-bold rounded-lg transition-colors duration-300"
                        >
                            Back to Home
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default EngineeringStream;
