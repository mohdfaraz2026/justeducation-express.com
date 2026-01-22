import React from 'react';
import { FaPlus, FaTrash } from 'react-icons/fa';

interface AdmissionFormProps {
    formData: any;
    handleArrayInputChange: (field: string, index: number, value: string) => void;
    addArrayItem: (field: string) => void;
    removeArrayItem: (field: string, index: number) => void;
}

const AdmissionForm: React.FC<AdmissionFormProps> = ({
    formData,
    handleArrayInputChange,
    addArrayItem,
    removeArrayItem
}) => {
    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-orange-50 p-4 rounded-lg border-l-4 border-[#F57C00]">
                <h3 className="text-lg font-bold text-[#0B3C5D] mb-1 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Admission Process
                </h3>
                <p className="text-sm text-gray-600">Define the step-by-step admission process</p>
            </div>

            <div>
                <label className="block text-sm font-medium text-[#0B3C5D] mb-3">
                    Admission Process Steps
                </label>
                {formData.admissionProcess.map((step: string, index: number) => (
                    <div key={index} className="flex gap-2 mb-3">
                        <div className="flex items-center justify-center w-8 h-10 bg-[#0B3C5D] text-white rounded-lg font-bold text-sm">
                            {index + 1}
                        </div>
                        <input
                            type="text"
                            value={step}
                            onChange={(e) => handleArrayInputChange('admissionProcess', index, e.target.value)}
                            className="flex-1 px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                            placeholder={`Step ${index + 1}: e.g., Fill online application form`}
                        />
                        <button
                            type="button"
                            onClick={() => removeArrayItem('admissionProcess', index)}
                            className="px-4 py-2.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
                        >
                            <FaTrash className="w-4 h-4" />
                        </button>
                    </div>
                ))}
                <button
                    type="button"
                    onClick={() => addArrayItem('admissionProcess')}
                    className="mt-2 px-5 py-2.5 bg-[#F57C00] text-white rounded-lg hover:bg-[#E67300] transition-colors flex items-center gap-2 font-medium"
                >
                    <FaPlus className="w-4 h-4" /> Add Step
                </button>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-orange-50 p-4 rounded-lg border-l-4 border-[#F57C00] mt-8">
                <h3 className="text-lg font-bold text-[#0B3C5D] mb-1 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Eligibility Criteria
                </h3>
                <p className="text-sm text-gray-600">Specify the eligibility requirements</p>
            </div>

            <div>
                <label className="block text-sm font-medium text-[#0B3C5D] mb-3">
                    Eligibility Criteria
                </label>
                {formData.eligibility.map((criteria: string, index: number) => (
                    <div key={index} className="flex gap-2 mb-3">
                        <div className="flex items-center justify-center w-8 h-10 bg-green-600 text-white rounded-lg font-bold text-sm">
                            ✓
                        </div>
                        <input
                            type="text"
                            value={criteria}
                            onChange={(e) => handleArrayInputChange('eligibility', index, e.target.value)}
                            className="flex-1 px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                            placeholder={`Eligibility ${index + 1}: e.g., 10+2 with 60% marks`}
                        />
                        <button
                            type="button"
                            onClick={() => removeArrayItem('eligibility', index)}
                            className="px-4 py-2.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
                        >
                            <FaTrash className="w-4 h-4" />
                        </button>
                    </div>
                ))}
                <button
                    type="button"
                    onClick={() => addArrayItem('eligibility')}
                    className="mt-2 px-5 py-2.5 bg-[#F57C00] text-white rounded-lg hover:bg-[#E67300] transition-colors flex items-center gap-2 font-medium"
                >
                    <FaPlus className="w-4 h-4" /> Add Criteria
                </button>
            </div>
        </div>
    );
};

export default AdmissionForm;
