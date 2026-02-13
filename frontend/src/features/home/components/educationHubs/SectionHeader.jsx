import React from 'react';

const SectionHeader = () => {
    return (
        <div className="text-center mb-10">
            <div className="inline-block mb-4">
                <span className="px-5 py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full text-sm font-bold border-2 border-orange-300 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                    ✨ Discover Learning Destinations
                </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
                <span className="bg-gradient-to-r from-[#0B3C5D] via-[#F57C00] to-[#0B3C5D] bg-clip-text text-transparent animate-gradient">
                    Explore Education Hubs
                </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto font-medium">
                Find the perfect learning destination from our comprehensive network of educational institutions,
                training centers, and skill development hubs across India.
            </p>

            {/* Decorative Elements */}
            <div className="flex items-center justify-center gap-4 mt-6">
                <div className="h-1 w-24 bg-gradient-to-r from-transparent via-[#F57C00] to-[#F57C00] rounded-full animate-pulse"></div>
                <div className="text-4xl animate-bounce">🎓</div>
                <div className="h-1 w-24 bg-gradient-to-l from-transparent via-[#0B3C5D] to-[#0B3C5D] rounded-full animate-pulse"></div>
            </div>

            {/* Add gradient animation */}
            <style jsx>{`
                @keyframes gradient {
                    0%, 100% {
                        background-size: 200% 200%;
                        background-position: left center;
                    }
                    50% {
                        background-size: 200% 200%;
                        background-position: right center;
                    }
                }
                .animate-gradient {
                    animation: gradient 3s ease infinite;
                }
            `}</style>
        </div>
    );
};

export default SectionHeader;
