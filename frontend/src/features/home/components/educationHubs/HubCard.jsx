import React, { useRef, useState, useEffect } from 'react';

const HubCard = ({ hub }) => {
    const scrollContainerRef = useRef(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(true);

    const checkScroll = () => {
        if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
            setShowLeftArrow(scrollLeft > 0);
            setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
        }
    };

    useEffect(() => {
        checkScroll();
        const container = scrollContainerRef.current;
        if (container) {
            container.addEventListener('scroll', checkScroll);
            return () => container.removeEventListener('scroll', checkScroll);
        }
    }, []);

    const scrollRight = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({
                left: 200,
                behavior: 'smooth'
            });
        }
    };

    const scrollLeft = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({
                left: -200,
                behavior: 'smooth'
            });
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-gray-100 group">
            {/* Header with gradient text and decorative underline */}
            <div className="px-4 pt-4 pb-3 mb-2">
                <h3 className="text-lg font-extrabold bg-gradient-to-r from-[#0B3C5D] to-[#F57C00] bg-clip-text text-transparent mb-2 group-hover:scale-105 transition-transform duration-300">
                    {hub.title}
                </h3>
                <div className="h-1 w-16 bg-gradient-to-r from-[#F57C00] to-[#E67300] rounded-full group-hover:w-24 transition-all duration-300"></div>
            </div>

            {/* Scrollable Items Container with Arrows */}
            <div className="relative px-3 pb-3">
                {/* Left Arrow - Shows when scrolled */}
                {showLeftArrow && hub.items.length > 3 && (
                    <button
                        onClick={scrollLeft}
                        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-7 h-7 flex items-center justify-center rounded-full bg-white hover:bg-[#F57C00] text-gray-700 hover:text-white transition-all duration-300 shadow-lg border-2 border-gray-200 hover:border-[#F57C00]"
                        aria-label="Scroll left"
                    >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                )}

                {/* Scrollable Container */}
                <div
                    ref={scrollContainerRef}
                    className="flex gap-2 overflow-x-auto scrollbar-hide scroll-smooth px-1"
                    style={{
                        scrollbarWidth: 'none',
                        msOverflowStyle: 'none',
                        WebkitOverflowScrolling: 'touch'
                    }}
                >
                    {hub.items.map((item, index) => (
                        <div
                            key={index}
                            className="flex-shrink-0 w-[calc(28.57%-0.4rem)] min-w-[85px] flex flex-col items-center cursor-pointer group/item"
                        >
                            {/* Image Container - Smaller with hover effect */}
                            <div className="w-full aspect-[7/5] rounded-lg overflow-hidden mb-1.5 bg-gradient-to-br from-blue-50 to-orange-50 relative group-hover/item:shadow-lg group-hover/item:scale-105 transition-all duration-300 border-2 border-transparent group-hover/item:border-[#F57C00]">
                                {/* Background highlight on hover */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#F57C00]/0 to-[#0B3C5D]/0 group-hover/item:from-[#F57C00]/10 group-hover/item:to-[#0B3C5D]/10 transition-all duration-300"></div>

                                {/* Optional: Add actual image if available */}
                                {item.image && (
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover group-hover/item:opacity-90 transition-opacity duration-300"
                                    />
                                )}
                            </div>

                            {/* Label - Smaller */}
                            <span className="text-sm font-semibold text-gray-700 text-center group-hover/item:text-[#F57C00] transition-colors leading-tight line-clamp-2">
                                {item.name}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Right Arrow - Shows when there are more items */}
                {showRightArrow && hub.items.length > 3 && (
                    <button
                        onClick={scrollRight}
                        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-7 h-7 flex items-center justify-center rounded-full bg-white hover:bg-[#F57C00] text-gray-700 hover:text-white transition-all duration-300 shadow-lg border-2 border-gray-200 hover:border-[#F57C00]"
                        aria-label="Scroll right"
                    >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                )}
            </div>

            {/* CSS to hide scrollbar */}
            <style jsx>{`
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </div>
    );
};

export default HubCard;
