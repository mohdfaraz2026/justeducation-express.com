import React, { useState, useEffect } from 'react';
import api from '../../../services/api';

interface ContactAddressFormProps {
    formData: any;
    handleNestedInputChange: (parent: string, field: string, value: any) => void;
}

const ContactAddressForm: React.FC<ContactAddressFormProps> = ({ formData, handleNestedInputChange }) => {
    const [states, setStates] = useState<Array<{ value: string; label: string }>>([]);
    const [allCities, setAllCities] = useState<Array<{ value: string; label: string }>>([]);
    const [loading, setLoading] = useState(true);

    // Fetch states and all cities once on mount
    useEffect(() => {
        const fetchLocationData = async () => {
            try {
                // Fetch states
                const stateResponse = await api.get('/filters/state');
                if (stateResponse.data && stateResponse.data.length > 0) {
                    setStates(stateResponse.data);
                }

                // Fetch all cities (since they don't have parentValue set properly)
                const cityResponse = await api.get('/filters/city');
                if (cityResponse.data && cityResponse.data.length > 0) {
                    setAllCities(cityResponse.data);
                }
            } catch (error) {
                console.error('Error fetching location data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchLocationData();
    }, []);

    const handleStateChange = (state: string) => {
        handleNestedInputChange('location', 'state', state);
        // Clear city when state changes
        handleNestedInputChange('location', 'city', '');
    };

    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-orange-50 p-4 rounded-lg border-l-4 border-[#F57C00]">
                <h3 className="text-lg font-bold text-[#0B3C5D] mb-1 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    Contact & Address
                </h3>
                <p className="text-sm text-gray-600">Contact details and location information</p>
            </div>

            {/* Contact Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Phone *
                    </label>
                    <input
                        type="tel"
                        value={formData.contact?.phone || ''}
                        onChange={(e) => handleNestedInputChange('contact', 'phone', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="1111111111"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Email *
                    </label>
                    <input
                        type="email"
                        value={formData.contact?.email || ''}
                        onChange={(e) => handleNestedInputChange('contact', 'email', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="info@gmail.com"
                        required
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Website
                    </label>
                    <input
                        type="url"
                        value={formData.contact?.website || ''}
                        onChange={(e) => handleNestedInputChange('contact', 'website', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="https://www.lpu.in/"
                    />
                </div>

                {/* State and City */}
                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        State *
                    </label>
                    {loading ? (
                        <div className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg bg-gray-50">
                            Loading states...
                        </div>
                    ) : (
                        <select
                            value={formData.location?.state || ''}
                            onChange={(e) => handleStateChange(e.target.value)}
                            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                            required
                        >
                            <option value="">Select State</option>
                            {states.map(state => (
                                <option key={state.value} value={state.value}>{state.label}</option>
                            ))}
                        </select>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        City *
                    </label>
                    <select
                        value={formData.location?.city || ''}
                        onChange={(e) => handleNestedInputChange('location', 'city', e.target.value)}
                        disabled={loading}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                        required
                    >
                        <option value="">Select City</option>
                        {allCities.map(city => (
                            <option key={city.value} value={city.value}>{city.label}</option>
                        ))}
                    </select>
                    <p className="text-xs text-gray-500 mt-1">All cities are shown (filter by state not available in database)</p>
                </div>

                {/* Full Address */}
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Full Address
                    </label>
                    <textarea
                        value={formData.location?.address || ''}
                        onChange={(e) => handleNestedInputChange('location', 'address', e.target.value)}
                        rows={2}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="Jalandhar, Punjab"
                    />
                    <p className="text-xs text-gray-500 mt-1">This address will be displayed on the college details page</p>
                </div>

                {/* Google Maps Link */}
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Google Maps Link
                    </label>
                    <input
                        type="url"
                        value={formData.location?.mapLink || ''}
                        onChange={(e) => handleNestedInputChange('location', 'mapLink', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="Paste Google Maps link here (e.g., https://maps.google.com/...)"
                    />
                </div>
            </div>
        </div>
    );
};

export default ContactAddressForm;
