import React, { useState } from 'react';
import { FaUpload, FaLink, FaSpinner, FaImage } from 'react-icons/fa';
import { useMediaUpload } from '../../../hooks/useMediaUpload';

interface BasicInfoFormProps {
    formData: any;
    handleInputChange: (field: string, value: any) => void;
}

const BasicInfoForm: React.FC<BasicInfoFormProps> = ({ formData, handleInputChange }) => {
    const { uploadState, uploadImage, resetUpload, validateFile } = useMediaUpload();
    const [uploadingField, setUploadingField] = useState<string | null>(null);
    const [logoMode, setLogoMode] = useState<'upload' | 'url'>('url');
    const [heroMode, setHeroMode] = useState<'upload' | 'url'>('url');

    const generateGoogleMapsLink = (latitude: string, longitude: string) => {
        return `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
    };

    const handleImageUpload = async (file: File, field: 'image' | 'heroBackground') => {
        try {
            setUploadingField(field);

            // Validate file
            const validation = validateFile(file, 'image');
            if (!validation.valid) {
                alert(validation.error);
                setUploadingField(null);
                return;
            }

            // Use college name for folder organization
            const collegeId = formData.basicInfo?.name?.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase() || 'temp';
            const category = field === 'image' ? 'logo' : 'hero';

            // Upload file
            const uploadedFile = await uploadImage(file, collegeId, category);

            // Update form data with uploaded file URL
            handleInputChange(`basicInfo.${field}`, uploadedFile.url);

            resetUpload();
            setUploadingField(null);
        } catch (error: any) {
            console.error('Upload error:', error);
            alert(error.response?.data?.message || 'Failed to upload image');
            setUploadingField(null);
        }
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
                        Stream *
                    </label>
                    <select
                        value={formData.basicInfo.stream || ''}
                        onChange={(e) => handleInputChange('basicInfo.stream', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        required
                    >
                        <option value="">Select Stream</option>
                        <option value="engineering">Engineering</option>
                        <option value="management">Management</option>
                        <option value="medical">Medical</option>
                        <option value="science">Science</option>
                        <option value="law">Law</option>
                        <option value="pharmacy">Pharmacy</option>
                        <option value="computer-application">Computer Application</option>
                        <option value="arts">Arts</option>
                        <option value="architecture">Architecture</option>
                        <option value="design">Design</option>
                        <option value="commerce">Commerce</option>
                        <option value="dental">Dental</option>
                        <option value="agriculture">Agriculture</option>
                        <option value="hotel-management">Hotel Management</option>
                        <option value="mass-communication">Mass Communication</option>
                        <option value="animation">Animation</option>
                        <option value="aviation">Aviation</option>
                        <option value="fashion-design">Fashion Design</option>
                        <option value="nursing">Nursing</option>
                        <option value="iti">ITI</option>
                    </select>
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
                        <option value="Semi-Government">Semi-Government</option>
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

            {/* College Logo Image */}
            <div>
                <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                    College Logo
                </label>

                {/* Mode Toggle */}
                <div className="mb-3 flex gap-2">
                    <button
                        type="button"
                        onClick={() => setLogoMode('upload')}
                        className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${logoMode === 'upload'
                                ? 'bg-[#F57C00] text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                    >
                        <FaUpload className="w-4 h-4" /> Upload Logo
                    </button>
                    <button
                        type="button"
                        onClick={() => setLogoMode('url')}
                        className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${logoMode === 'url'
                                ? 'bg-[#F57C00] text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                    >
                        <FaLink className="w-4 h-4" /> Use URL
                    </button>
                </div>

                {logoMode === 'upload' ? (
                    <div className="relative">
                        <input
                            type="file"
                            accept="image/jpeg,image/jpg,image/png,image/webp"
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                    handleImageUpload(file, 'image');
                                }
                            }}
                            disabled={uploadingField === 'image'}
                            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#F57C00] file:text-white hover:file:bg-[#E67300] disabled:opacity-50"
                        />
                        {uploadingField === 'image' && (
                            <div className="absolute inset-0 bg-white bg-opacity-90 flex items-center justify-center rounded-lg">
                                <div className="flex items-center gap-2">
                                    <FaSpinner className="w-5 h-5 animate-spin text-[#F57C00]" />
                                    <span className="text-sm font-medium text-[#0B3C5D]">
                                        Uploading... {uploadState.progress}%
                                    </span>
                                </div>
                            </div>
                        )}
                        <p className="mt-1 text-xs text-gray-500">Max 5MB (JPEG, PNG, WebP)</p>
                    </div>
                ) : (
                    <input
                        type="url"
                        value={formData.basicInfo.image}
                        onChange={(e) => handleInputChange('basicInfo.image', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="https://example.com/college-logo.jpg"
                    />
                )}

                {/* Logo Preview */}
                {formData.basicInfo.image && (
                    <div className="mt-3 p-3 border-2 border-gray-200 rounded-lg bg-gray-50">
                        <p className="text-xs font-medium text-gray-600 mb-2">Preview:</p>
                        <div className="flex items-center gap-3">
                            <FaImage className="w-4 h-4 text-[#F57C00]" />
                            <img
                                src={formData.basicInfo.image}
                                alt="College Logo"
                                className="max-h-20 rounded-lg object-contain"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/100?text=Logo';
                                }}
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Hero Background Image */}
            <div>
                <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                    Hero Background Image
                </label>

                {/* Mode Toggle */}
                <div className="mb-3 flex gap-2">
                    <button
                        type="button"
                        onClick={() => setHeroMode('upload')}
                        className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${heroMode === 'upload'
                                ? 'bg-[#F57C00] text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                    >
                        <FaUpload className="w-4 h-4" /> Upload Image
                    </button>
                    <button
                        type="button"
                        onClick={() => setHeroMode('url')}
                        className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${heroMode === 'url'
                                ? 'bg-[#F57C00] text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                    >
                        <FaLink className="w-4 h-4" /> Use URL
                    </button>
                </div>

                {heroMode === 'upload' ? (
                    <div className="relative">
                        <input
                            type="file"
                            accept="image/jpeg,image/jpg,image/png,image/webp"
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                    handleImageUpload(file, 'heroBackground');
                                }
                            }}
                            disabled={uploadingField === 'heroBackground'}
                            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#F57C00] file:text-white hover:file:bg-[#E67300] disabled:opacity-50"
                        />
                        {uploadingField === 'heroBackground' && (
                            <div className="absolute inset-0 bg-white bg-opacity-90 flex items-center justify-center rounded-lg">
                                <div className="flex items-center gap-2">
                                    <FaSpinner className="w-5 h-5 animate-spin text-[#F57C00]" />
                                    <span className="text-sm font-medium text-[#0B3C5D]">
                                        Uploading... {uploadState.progress}%
                                    </span>
                                </div>
                            </div>
                        )}
                        <p className="mt-1 text-xs text-gray-500">Max 5MB (JPEG, PNG, WebP)</p>
                    </div>
                ) : (
                    <input
                        type="url"
                        value={formData.basicInfo.heroBackground}
                        onChange={(e) => handleInputChange('basicInfo.heroBackground', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="https://example.com/hero-background.jpg"
                    />
                )}

                {/* Hero Preview */}
                {formData.basicInfo.heroBackground && (
                    <div className="mt-3 p-3 border-2 border-gray-200 rounded-lg bg-gray-50">
                        <p className="text-xs font-medium text-gray-600 mb-2">Preview:</p>
                        <div className="flex items-center gap-3">
                            <FaImage className="w-4 h-4 text-[#F57C00]" />
                            <img
                                src={formData.basicInfo.heroBackground}
                                alt="Hero Background"
                                className="max-h-32 rounded-lg object-cover w-full"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x200?text=Hero+Background';
                                }}
                            />
                        </div>
                    </div>
                )}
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
