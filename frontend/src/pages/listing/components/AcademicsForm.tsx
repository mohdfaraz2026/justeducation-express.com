import React from 'react';

interface AcademicsFormProps {
    formData: any;
    handleNestedInputChange: (parent: string, field: string, value: any) => void;
    handleArrayInputChange: (field: string, index: number, value: string) => void;
    addArrayItem: (field: string) => void;
    removeArrayItem: (field: string, index: number) => void;
}

const AcademicsForm: React.FC<AcademicsFormProps> = ({
    formData,
    handleNestedInputChange,
    handleArrayInputChange,
    addArrayItem,
    removeArrayItem
}) => {
    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-orange-50 p-4 rounded-lg border-l-4 border-[#F57C00]">
                <h3 className="text-lg font-bold text-[#0B3C5D] mb-1 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    Rankings & Recognition
                </h3>
                <p className="text-sm text-gray-600">College rankings and accreditations</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        World Ranking
                    </label>
                    <input
                        type="text"
                        value={formData.rankings.worldRank}
                        onChange={(e) => handleNestedInputChange('rankings', 'worldRank', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="e.g., #457 in World"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        India Ranking
                    </label>
                    <input
                        type="text"
                        value={formData.rankings.indiaRank}
                        onChange={(e) => handleNestedInputChange('rankings', 'indiaRank', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="e.g., #4 in India"
                    />
                </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-orange-50 p-4 rounded-lg border-l-4 border-[#F57C00] mt-8">
                <h3 className="text-lg font-bold text-[#0B3C5D] mb-1">Study Options</h3>
                <p className="text-sm text-gray-600">Available study modes</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#F57C00] transition-all">
                    <input
                        type="checkbox"
                        checked={formData.studyOptions.online}
                        onChange={(e) => handleNestedInputChange('studyOptions', 'online', e.target.checked)}
                        className="w-5 h-5 text-[#F57C00] border-gray-300 rounded focus:ring-[#F57C00]"
                    />
                    <span className="ml-3 font-medium text-gray-700">Study Online</span>
                </label>
                <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#F57C00] transition-all">
                    <input
                        type="checkbox"
                        checked={formData.studyOptions.partTime}
                        onChange={(e) => handleNestedInputChange('studyOptions', 'partTime', e.target.checked)}
                        className="w-5 h-5 text-[#F57C00] border-gray-300 rounded focus:ring-[#F57C00]"
                    />
                    <span className="ml-3 font-medium text-gray-700">Part Time</span>
                </label>
                <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#F57C00] transition-all">
                    <input
                        type="checkbox"
                        checked={formData.studyOptions.fullTime}
                        onChange={(e) => handleNestedInputChange('studyOptions', 'fullTime', e.target.checked)}
                        className="w-5 h-5 text-[#F57C00] border-gray-300 rounded focus:ring-[#F57C00]"
                    />
                    <span className="ml-3 font-medium text-gray-700">Full Time</span>
                </label>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-orange-50 p-4 rounded-lg border-l-4 border-[#F57C00] mt-8">
                <h3 className="text-lg font-bold text-[#0B3C5D] mb-1">Features</h3>
                <p className="text-sm text-gray-600">Special features and approvals</p>
            </div>

            <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#F57C00] transition-all">
                        <input
                            type="checkbox"
                            checked={formData.features.featured}
                            onChange={(e) => handleNestedInputChange('features', 'featured', e.target.checked)}
                            className="w-5 h-5 text-[#F57C00] border-gray-300 rounded focus:ring-[#F57C00]"
                        />
                        <span className="ml-3 font-medium text-gray-700">Featured College</span>
                    </label>
                    <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#F57C00] transition-all">
                        <input
                            type="checkbox"
                            checked={formData.features.scholarship}
                            onChange={(e) => handleNestedInputChange('features', 'scholarship', e.target.checked)}
                            className="w-5 h-5 text-[#F57C00] border-gray-300 rounded focus:ring-[#F57C00]"
                        />
                        <span className="ml-3 font-medium text-gray-700">Scholarship Available</span>
                    </label>
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Approved By
                    </label>
                    <input
                        type="text"
                        value={formData.features.approvedBy}
                        onChange={(e) => handleNestedInputChange('features', 'approvedBy', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="e.g., UGC, AICTE, NAAC"
                    />
                </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-orange-50 p-4 rounded-lg border-l-4 border-[#F57C00] mt-8">
                <h3 className="text-lg font-bold text-[#0B3C5D] mb-1">Languages & Food</h3>
                <p className="text-sm text-gray-600">Languages taught and food options</p>
            </div>

            <div>
                <label className="block text-sm font-medium text-[#0B3C5D] mb-3">
                    Languages Taught
                </label>
                {formData.languages.map((language: string, index: number) => (
                    <div key={index} className="flex gap-2 mb-3">
                        <input
                            type="text"
                            value={language}
                            onChange={(e) => handleArrayInputChange('languages', index, e.target.value)}
                            className="flex-1 px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                            placeholder={`Language ${index + 1}`}
                        />
                        <button
                            type="button"
                            onClick={() => removeArrayItem('languages', index)}
                            className="px-4 py-2.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                        >
                            ✕
                        </button>
                    </div>
                ))}
                <button
                    type="button"
                    onClick={() => addArrayItem('languages')}
                    className="mt-2 px-5 py-2.5 bg-[#F57C00] text-white rounded-lg hover:bg-[#E67300] transition-colors flex items-center gap-2 font-medium"
                >
                    + Add Language
                </button>
            </div>

            <div>
                <label className="block text-sm font-medium text-[#0B3C5D] mb-3">
                    Food Details
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#F57C00] transition-all">
                        <input
                            type="checkbox"
                            checked={formData.foodDetails.vegetarian}
                            onChange={(e) => handleNestedInputChange('foodDetails', 'vegetarian', e.target.checked)}
                            className="w-5 h-5 text-[#F57C00] border-gray-300 rounded focus:ring-[#F57C00]"
                        />
                        <span className="ml-3 font-medium text-gray-700">Vegetarian Available</span>
                    </label>
                    <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#F57C00] transition-all">
                        <input
                            type="checkbox"
                            checked={formData.foodDetails.nonVegetarian}
                            onChange={(e) => handleNestedInputChange('foodDetails', 'nonVegetarian', e.target.checked)}
                            className="w-5 h-5 text-[#F57C00] border-gray-300 rounded focus:ring-[#F57C00]"
                        />
                        <span className="ml-3 font-medium text-gray-700">Non-Vegetarian Available</span>
                    </label>
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Food Description
                    </label>
                    <textarea
                        value={formData.foodDetails.description}
                        onChange={(e) => handleNestedInputChange('foodDetails', 'description', e.target.value)}
                        rows={3}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                        placeholder="Describe the food facilities and menu..."
                    />
                </div>
            </div>
        </div>
    );
};

export default AcademicsForm;
