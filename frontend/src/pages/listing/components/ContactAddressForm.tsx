import React from 'react';

interface ContactAddressFormProps {
    formData: any;
    handleNestedInputChange: (parent: string, field: string, value: any) => void;
}

const ContactAddressForm: React.FC<ContactAddressFormProps> = ({ formData, handleNestedInputChange }) => {
    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-orange-50 p-4 rounded-lg border-l-4 border-[#F57C00]">
                <h3 className="text-lg font-bold text-[#0B3C5D] mb-1 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    Contact Information
                </h3>
                <p className="text-sm text-gray-600">Primary contact details for the college</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Phone Number *
                    </label>
                    <input
                        type="tel"
                        value={formData.contact.phone}
                        onChange={(e) => handleNestedInputChange('contact', 'phone', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="+91 1234567890"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Email Address *
                    </label>
                    <input
                        type="email"
                        value={formData.contact.email}
                        onChange={(e) => handleNestedInputChange('contact', 'email', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="info@college.edu"
                        required
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Website
                    </label>
                    <input
                        type="url"
                        value={formData.contact.website}
                        onChange={(e) => handleNestedInputChange('contact', 'website', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="https://www.college.edu"
                    />
                </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-orange-50 p-4 rounded-lg border-l-4 border-[#F57C00] mt-8">
                <h3 className="text-lg font-bold text-[#0B3C5D] mb-1 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Address Information
                </h3>
                <p className="text-sm text-gray-600">Physical location and office details</p>
            </div>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        College Address *
                    </label>
                    <textarea
                        value={formData.address.collegeAddress}
                        onChange={(e) => handleNestedInputChange('address', 'collegeAddress', e.target.value)}
                        rows={3}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="Enter complete college address"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Office Address
                    </label>
                    <textarea
                        value={formData.address.officeAddress}
                        onChange={(e) => handleNestedInputChange('address', 'officeAddress', e.target.value)}
                        rows={3}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="Enter office address (if different)"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                            Office Phone
                        </label>
                        <input
                            type="tel"
                            value={formData.address.officePhone}
                            onChange={(e) => handleNestedInputChange('address', 'officePhone', e.target.value)}
                            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                            placeholder="+91 1234567890"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                            Office Fax
                        </label>
                        <input
                            type="tel"
                            value={formData.address.officeFax}
                            onChange={(e) => handleNestedInputChange('address', 'officeFax', e.target.value)}
                            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                            placeholder="+91 1234567890"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                            Office Email
                        </label>
                        <input
                            type="email"
                            value={formData.address.officeEmail}
                            onChange={(e) => handleNestedInputChange('address', 'officeEmail', e.target.value)}
                            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                            placeholder="office@college.edu"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                            Office Website
                        </label>
                        <input
                            type="url"
                            value={formData.address.officeWebsite}
                            onChange={(e) => handleNestedInputChange('address', 'officeWebsite', e.target.value)}
                            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                            placeholder="https://office.college.edu"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactAddressForm;
