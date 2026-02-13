const FacilitiesSidebar = ({ facilities, loading }) => {
    if (loading) {
        return (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
                <h2 className="text-lg font-extrabold text-[#0B3C5D] mb-4">Facilities</h2>
                <div className="flex justify-center items-center py-8">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#0B3C5D]"></div>
                </div>
            </div>
        );
    }

    if (!facilities || facilities.length === 0) {
        return (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
                <h2 className="text-lg font-extrabold text-[#0B3C5D] mb-4">Facilities</h2>
                <div className="text-center py-6 text-gray-500 text-sm">
                    <p>No facilities information available</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
            <h2 className="text-lg font-extrabold text-[#0B3C5D] mb-4">Facilities</h2>
            <div className="grid grid-cols-2 gap-3">
                {facilities.map((facility, index) => (
                    <div key={index} className="flex items-center p-2.5 bg-gray-50 border border-gray-200 rounded-xl">
                        <div className="w-2 h-2 bg-[#F57C00] rounded-full mr-2 flex-shrink-0"></div>
                        <span className="text-gray-800 text-sm font-semibold">{facility.name || facility}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FacilitiesSidebar;
