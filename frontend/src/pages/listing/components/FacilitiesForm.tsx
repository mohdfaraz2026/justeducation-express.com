import React from 'react';
import { FaPlus, FaTrash } from 'react-icons/fa';

interface FacilitiesFormProps {
    formData: any;
    handleArrayInputChange: (field: string, index: number, value: string) => void;
    handleNestedInputChange: (parent: string, field: string, value: any) => void;
    addArrayItem: (field: string) => void;
    removeArrayItem: (field: string, index: number) => void;
}

const FacilitiesForm: React.FC<FacilitiesFormProps> = ({
    formData,
    handleArrayInputChange,
    handleNestedInputChange,
    addArrayItem,
    removeArrayItem
}) => {
    const facilityIcons = ['🏥', '📚', '🏀', '🍽️', '🚌', '💻', '🔬', '🎭', '🏊', '🎨'];

    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-orange-50 p-4 rounded-lg border-l-4 border-[#F57C00]">
                <h3 className="text-lg font-bold text-[#0B3C5D] mb-1 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    Available Facilities
                </h3>
                <p className="text-sm text-gray-600">List all facilities available at the college</p>
            </div>

            <div>
                <label className="block text-sm font-medium text-[#0B3C5D] mb-3">
                    Facilities
                </label>
                {formData.facilities.map((facility: string, index: number) => (
                    <div key={index} className="flex gap-2 mb-3">
                        <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-[#0B3C5D] to-[#0F4D73] text-white rounded-lg text-lg">
                            {facilityIcons[index % facilityIcons.length]}
                        </div>
                        <input
                            type="text"
                            value={facility}
                            onChange={(e) => handleArrayInputChange('facilities', index, e.target.value)}
                            className="flex-1 px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                            placeholder={`Facility ${index + 1}: e.g., Library, Sports Complex, Cafeteria`}
                        />
                        <button
                            type="button"
                            onClick={() => removeArrayItem('facilities', index)}
                            className="px-4 py-2.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
                        >
                            <FaTrash className="w-4 h-4" />
                        </button>
                    </div>
                ))}
                <button
                    type="button"
                    onClick={() => addArrayItem('facilities')}
                    className="mt-2 px-5 py-2.5 bg-[#F57C00] text-white rounded-lg hover:bg-[#E67300] transition-colors flex items-center gap-2 font-medium"
                >
                    <FaPlus className="w-4 h-4" /> Add Facility
                </button>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-orange-50 p-4 rounded-lg border-l-4 border-[#F57C00] mt-8">
                <h3 className="text-lg font-bold text-[#0B3C5D] mb-1">Campus Details</h3>
                <p className="text-sm text-gray-600">Provide campus size and student-teacher ratio</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Campus Size
                    </label>
                    <input
                        type="text"
                        value={formData.quickFacts.campusSize}
                        onChange={(e) => handleNestedInputChange('quickFacts', 'campusSize', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="e.g., 100 Acres"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Student-Teacher Ratio
                    </label>
                    <input
                        type="text"
                        value={formData.quickFacts.studentTeacherRatio}
                        onChange={(e) => handleNestedInputChange('quickFacts', 'studentTeacherRatio', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="e.g., 15:1"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Gender
                    </label>
                    <select
                        value={formData.quickFacts.gender}
                        onChange={(e) => handleNestedInputChange('quickFacts', 'gender', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                    >
                        <option value="Coed">Coed</option>
                        <option value="Boys Only">Boys Only</option>
                        <option value="Girls Only">Girls Only</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Campus Type
                    </label>
                    <select
                        value={formData.quickFacts.campusType}
                        onChange={(e) => handleNestedInputChange('quickFacts', 'campusType', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                    >
                        <option value="Residential">Residential</option>
                        <option value="Non-Residential">Non-Residential</option>
                        <option value="Both">Both</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Programs Offered
                    </label>
                    <input
                        type="text"
                        value={formData.quickFacts.programs}
                        onChange={(e) => handleNestedInputChange('quickFacts', 'programs', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="e.g., UG, PG, PhD"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Academic Session
                    </label>
                    <input
                        type="text"
                        value={formData.quickFacts.academicSession}
                        onChange={(e) => handleNestedInputChange('quickFacts', 'academicSession', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="e.g., July to May"
                    />
                </div>
            </div>
        </div>
    );
};

export default FacilitiesForm;
