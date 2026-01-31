import React from 'react';
import { Home, Bed, Wifi, Coffee, Shield, CheckCircle2 } from 'lucide-react';

const HostelSection = ({ hostels = [] }) => {
    // Icons map for consistent facility display
    const getFacilityIcon = (facilityName) => {
        const name = facilityName.toLowerCase();
        if (name.includes('wifi') || name.includes('internet')) return Wifi;
        if (name.includes('mess') || name.includes('food') || name.includes('canteen')) return Coffee;
        if (name.includes('security') || name.includes('cctv')) return Shield;
        if (name.includes('ac') || name.includes('air')) return Home; // Using Home icon for AC/Room type
        return CheckCircle2; // Default icon
    };

    if (!hostels || hostels.length === 0) {
        return (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
                <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Home className="w-8 h-8 text-[#F57C00]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Hostel Information</h3>
                <p className="text-gray-600">No hostel information available for this college yet.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Hostel & Accommodation</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {hostels.map((hostel, index) => (
                    <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className={`p-3 rounded-xl ${hostel.type === 'Boys' ? 'bg-blue-50' :
                                        hostel.type === 'Girls' ? 'bg-pink-50' : 'bg-purple-50'
                                    }`}>
                                    <Home className={`w-6 h-6 ${hostel.type === 'Boys' ? 'text-blue-600' :
                                            hostel.type === 'Girls' ? 'text-pink-600' : 'text-purple-600'
                                        }`} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900">{hostel.name}</h3>
                                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${hostel.type === 'Boys' ? 'bg-blue-100 text-blue-700' :
                                            hostel.type === 'Girls' ? 'bg-pink-100 text-pink-700' : 'bg-purple-100 text-purple-700'
                                        }`}>
                                        {hostel.type} Hostel
                                    </span>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-gray-500">Capacity</p>
                                <p className="font-bold text-gray-900 flex items-center gap-1 justify-end">
                                    <Bed className="w-4 h-4 text-gray-400" />
                                    {hostel.capacity} Beds
                                </p>
                            </div>
                        </div>

                        {hostel.description && (
                            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                                {hostel.description}
                            </p>
                        )}

                        <div className="mb-6">
                            <h4 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">Facilities</h4>
                            <div className="flex flex-wrap gap-2">
                                {hostel.facilities?.map((facility, i) => {
                                    const Icon = getFacilityIcon(facility);
                                    return (
                                        <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 text-gray-700 rounded-lg text-sm border border-gray-100">
                                            <Icon className="w-3.5 h-3.5 text-[#F57C00]" />
                                            {facility}
                                        </span>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">Starting from</p>
                                <p className="text-xl font-bold text-[#F57C00]">
                                    ₹{hostel.fees?.min?.toLocaleString()}
                                    <span className="text-sm text-gray-500 font-normal"> / {hostel.fees?.per}</span>
                                </p>
                            </div>
                            {/* <button className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-black transition-colors">
                                View Details
                            </button> */}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HostelSection;
