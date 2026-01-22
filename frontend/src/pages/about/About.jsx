const About = () => {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-[#0B3C5D] to-[#0F4D73] py-16 md:py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="text-center text-white">
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">
                            About Just Education
                        </h1>
                        <p className="text-base md:text-lg text-blue-100 max-w-3xl mx-auto">
                            Empowering students to make informed decisions about their educational journey
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-16 md:py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-2xl md:text-3xl font-extrabold text-[#0B3C5D] mb-4">
                                Our Mission
                            </h2>
                            <p className="text-gray-600 leading-relaxed mb-4">
                                Just Education is dedicated to simplifying the college discovery process for students across India.
                                We believe that every student deserves access to comprehensive, accurate, and unbiased information
                                about educational institutions.
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                Our platform brings together verified college data, real student reviews, and detailed course
                                information to help you make the best decision for your future.
                            </p>
                        </div>
                        <div className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-2xl p-8 border-2 border-blue-100">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="text-center">
                                    <div className="text-3xl font-extrabold text-[#0B3C5D] mb-1">2.2K+</div>
                                    <div className="text-sm text-gray-600">Colleges</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-extrabold text-[#F57C00] mb-1">20</div>
                                    <div className="text-sm text-gray-600">Streams</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-extrabold text-[#00897B] mb-1">50K+</div>
                                    <div className="text-sm text-gray-600">Reviews</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-extrabold text-[#0B3C5D] mb-1">100%</div>
                                    <div className="text-sm text-gray-600">Free</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-16 md:py-20 bg-gray-50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl md:text-3xl font-extrabold text-[#0B3C5D] mb-3">
                            Our Core Values
                        </h2>
                        <p className="text-sm text-gray-600">
                            The principles that guide everything we do
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white rounded-xl p-6 shadow-md border-2 border-gray-100">
                            <div className="w-12 h-12 bg-[#0B3C5D] rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-[#0B3C5D] mb-2">Transparency</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                We provide honest, unbiased information about colleges without any hidden agendas or paid promotions.
                            </p>
                        </div>

                        <div className="bg-white rounded-xl p-6 shadow-md border-2 border-gray-100">
                            <div className="w-12 h-12 bg-[#F57C00] rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-[#0B3C5D] mb-2">Accuracy</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Our team regularly verifies and updates college information to ensure you get the most current data.
                            </p>
                        </div>

                        <div className="bg-white rounded-xl p-6 shadow-md border-2 border-gray-100">
                            <div className="w-12 h-12 bg-[#00897B] rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-[#0B3C5D] mb-2">Student-First</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Every feature and decision is made with students' best interests in mind, ensuring a helpful experience.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 md:py-20 bg-gradient-to-br from-[#0B3C5D] to-[#0F4D73]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="text-center text-white">
                        <h2 className="text-2xl md:text-3xl font-extrabold mb-4">
                            Ready to Find Your Perfect College?
                        </h2>
                        <p className="text-base text-blue-100 mb-8 max-w-2xl mx-auto">
                            Start exploring thousands of verified colleges across India
                        </p>
                        <a
                            href="/"
                            className="inline-flex items-center gap-2 px-8 py-3 bg-[#F57C00] hover:bg-[#E67300] text-white font-bold rounded-lg transition-colors duration-300 shadow-lg"
                        >
                            Explore Colleges
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
