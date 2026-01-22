import React from 'react';

interface BasicInfoFormProps {
    formData: any;
    handleInputChange: (field: string, value: any) => void;
}

const BasicInfoForm: React.FC<BasicInfoFormProps> = ({ formData, handleInputChange }) => {
    const generateGoogleMapsLink = (latitude: string, longitude: string) => {
        return `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        College Name *
                    </label>
                    <input
                        type="text"
                        value={formData.basicInfo.name}
                        onChange={(e) => handleInputChange('basicInfo.name', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="Enter college name"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Short Name *
                    </label>
                    <input
                        type="text"
                        value={formData.basicInfo.shortName}
                        onChange={(e) => handleInputChange('basicInfo.shortName', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="e.g., IIT, NIT, AIIMS"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Location *
                    </label>
                    <input
                        type="text"
                        value={formData.basicInfo.location}
                        onChange={(e) => handleInputChange('basicInfo.location', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="City, State"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Latitude
                    </label>
                    <input
                        type="number"
                        step="any"
                        value={formData.basicInfo.latitude}
                        onChange={(e) => handleInputChange('basicInfo.latitude', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="28.7041"
                        min="-90"
                        max="90"
                    />
                    <p className="text-xs text-gray-500 mt-1">Between -90 and 90 degrees</p>
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Longitude
                    </label>
                    <input
                        type="number"
                        step="any"
                        value={formData.basicInfo.longitude}
                        onChange={(e) => handleInputChange('basicInfo.longitude', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="77.1025"
                        min="-180"
                        max="180"
                    />
                    <p className="text-xs text-gray-500 mt-1">Between -180 and 180 degrees</p>
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Established Year *
                    </label>
                    <input
                        type="text"
                        value={formData.basicInfo.established}
                        onChange={(e) => handleInputChange('basicInfo.established', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="1922"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Number of Students
                    </label>
                    <input
                        type="text"
                        value={formData.basicInfo.students}
                        onChange={(e) => handleInputChange('basicInfo.students', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="10,000+"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Rating (out of 5)
                    </label>
                    <input
                        type="number"
                        step="0.1"
                        min="0"
                        max="5"
                        value={formData.basicInfo.rating}
                        onChange={(e) => handleInputChange('basicInfo.rating', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="4.5"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        College Type *
                    </label>
                    <select
                        value={formData.basicInfo.type}
                        onChange={(e) => handleInputChange('basicInfo.type', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        required
                    >
                        <option value="">Select Type</option>
                        <option value="Government">Government</option>
                        <option value="Private">Private</option>
                        <option value="Autonomous">Autonomous</option>
                        <option value="Deemed">Deemed</option>
                    </select>
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                    College Description *
                </label>
                <textarea
                    value={formData.basicInfo.description}
                    onChange={(e) => handleInputChange('basicInfo.description', e.target.value)}
                    rows={6}
                    className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                    placeholder="Provide a detailed description of the college..."
                    required
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        College Image URL
                    </label>
                    <input
                        type="url"
                        value={formData.basicInfo.image}
                        onChange={(e) => handleInputChange('basicInfo.image', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="https://example.com/college-image.jpg"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Hero Background Image URL
                    </label>
                    <input
                        type="url"
                        value={formData.basicInfo.heroBackground}
                        onChange={(e) => handleInputChange('basicInfo.heroBackground', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="https://example.com/hero-background.jpg"
                    />
                </div>
            </div>

            {formData.basicInfo.latitude && formData.basicInfo.longitude && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                    <h3 className="text-sm font-semibold text-[#0B3C5D] mb-2 flex items-center gap-2">
                        <svg className="w-5 h-5 text-[#F57C00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Get Directions
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">
                        Use the coordinates to generate a Google Maps direction link
                    </p>
                    <a
                        href={generateGoogleMapsLink(formData.basicInfo.latitude, formData.basicInfo.longitude)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-[#F57C00] text-white rounded-lg hover:bg-[#E67300] transition-colors font-medium"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        </svg>
                        Get Directions on Google Maps
                    </a>
                </div>
            )}
        </div>
    );
};

export default BasicInfoForm;
