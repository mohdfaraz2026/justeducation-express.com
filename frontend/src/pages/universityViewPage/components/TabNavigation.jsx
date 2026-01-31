import { useState, useEffect, useRef } from 'react';
import { MdInfo, MdSchool, MdPhotoLibrary, MdVideoLibrary, MdRateReview, MdHelp } from 'react-icons/md';

const TabNavigation = ({ activeTab, onTabChange, tabs }) => {
    const [showLeftScroll, setShowLeftScroll] = useState(false);
    const [showRightScroll, setShowRightScroll] = useState(true);
    const tabsScrollRef = useRef(null);

    const tabIcons = {
        'Overview': MdInfo,
        'Courses & Fees': MdSchool,
        'Photos': MdPhotoLibrary,
        'Videos': MdVideoLibrary,
        'Reviews': MdRateReview,
        'FAQ': MdHelp
    };

    const handleTabsScroll = () => {
        if (tabsScrollRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = tabsScrollRef.current;
            setShowLeftScroll(scrollLeft > 0);
            setShowRightScroll(scrollLeft < scrollWidth - clientWidth - 10);
        }
    };

    const scrollTabs = (direction) => {
        if (tabsScrollRef.current) {
            tabsScrollRef.current.scrollBy({
                left: direction === 'left' ? -200 : 200,
                behavior: 'smooth'
            });
        }
    };

    useEffect(() => {
        const tabsEl = tabsScrollRef.current;
        if (tabsEl) {
            tabsEl.addEventListener('scroll', handleTabsScroll);
            handleTabsScroll();
            setTimeout(handleTabsScroll, 500);
        }
        return () => {
            if (tabsEl) {
                tabsEl.removeEventListener('scroll', handleTabsScroll);
            }
        };
    }, []);

    return (
        <div className="sticky top-0 md:top-[130px] z-30 bg-gradient-to-r from-slate-50 to-gray-50 border-b border-gray-200 shadow-md">
            <div className="relative w-full">
                {showLeftScroll && (
                    <button
                        onClick={() => scrollTabs('left')}
                        className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white shadow-lg rounded-r-xl h-10 w-10 flex items-center justify-center border border-gray-300 hover:bg-blue-50 hover:border-blue-400 transition-all"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <polyline points="15 18 9 12 15 6"></polyline>
                        </svg>
                    </button>
                )}

                <div
                    className="flex overflow-x-auto py-3 px-10 hide-scrollbar"
                    ref={tabsScrollRef}
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    <div className="flex gap-3 whitespace-nowrap mx-auto">
                        {tabs.map(tab => {
                            const Icon = tabIcons[tab];
                            return (
                                <button
                                    key={tab}
                                    className={`px-5 py-2.5 rounded-xl transition-all duration-300 text-sm font-semibold flex items-center gap-2 ${activeTab === tab
                                        ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-200 scale-105'
                                        : 'bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-700 border border-gray-200 hover:border-blue-300 hover:shadow-md'
                                        }`}
                                    onClick={() => onTabChange(tab)}
                                >
                                    {Icon && <Icon className="text-lg" />}
                                    {tab}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {showRightScroll && (
                    <button
                        onClick={() => scrollTabs('right')}
                        className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white shadow-lg rounded-l-xl h-10 w-10 flex items-center justify-center border border-gray-300 hover:bg-blue-50 hover:border-blue-400 transition-all"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    </button>
                )}
            </div>
        </div>
    );
};

export default TabNavigation;
