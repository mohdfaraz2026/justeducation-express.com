import React from 'react';
import { FaPlus, FaTrash, FaEye, FaHeart, FaRupeeSign, FaGraduationCap, FaCalendarAlt } from 'react-icons/fa';

interface ProgramsFormProps {
    formData: any;
    setFormData: React.Dispatch<React.SetStateAction<any>>;
}

const ProgramsForm: React.FC<ProgramsFormProps> = ({ formData, setFormData }) => {
    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-orange-50 p-4 rounded-lg border-l-4 border-[#F57C00]">
                <h3 className="text-lg font-bold text-[#0B3C5D] mb-1 flex items-center gap-2">
                    <FaGraduationCap className="w-5 h-5" />
                    Programs Offered
                </h3>
                <p className="text-sm text-gray-600">Add programs offered by the college</p>
            </div>

            {formData.programs.map((program: any, index: number) => (
                <div key={index} className="border-2 border-gray-200 rounded-lg p-5 bg-white shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="font-semibold text-[#0B3C5D] flex items-center gap-2">
                            <span className="bg-[#F57C00] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">
                                {index + 1}
                            </span>
                            Program #{index + 1}
                        </h4>
                        <button
                            type="button"
                            onClick={() => {
                                const updatedPrograms = formData.programs.filter((_: any, i: number) => i !== index);
                                setFormData((prev: any) => ({ ...prev, programs: updatedPrograms }));
                            }}
                            className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
                        >
                            <FaTrash className="w-4 h-4" /> Remove
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-[#0B3C5D] mb-2 flex items-center gap-2">
                                <FaGraduationCap className="w-4 h-4 text-[#F57C00]" />
                                Program Name *
                            </label>
                            <input
                                type="text"
                                value={program.name}
                                onChange={(e) => {
                                    const updatedPrograms = [...formData.programs];
                                    updatedPrograms[index] = { ...program, name: e.target.value };
                                    setFormData((prev: any) => ({ ...prev, programs: updatedPrograms }));
                                }}
                                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                                placeholder="e.g., B.Tech Computer Science"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#0B3C5D] mb-2 flex items-center gap-2">
                                <FaEye className="w-4 h-4 text-[#F57C00]" />
                                Views
                            </label>
                            <input
                                type="text"
                                value={program.views}
                                onChange={(e) => {
                                    const updatedPrograms = [...formData.programs];
                                    updatedPrograms[index] = { ...program, views: e.target.value };
                                    setFormData((prev: any) => ({ ...prev, programs: updatedPrograms }));
                                }}
                                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                                placeholder="e.g., 7.3K"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#0B3C5D] mb-2 flex items-center gap-2">
                                <FaHeart className="w-4 h-4 text-[#F57C00]" />
                                Interest
                            </label>
                            <input
                                type="text"
                                value={program.interest}
                                onChange={(e) => {
                                    const updatedPrograms = [...formData.programs];
                                    updatedPrograms[index] = { ...program, interest: e.target.value };
                                    setFormData((prev: any) => ({ ...prev, programs: updatedPrograms }));
                                }}
                                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                                placeholder="e.g., 1188"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#0B3C5D] mb-2 flex items-center gap-2">
                                <FaRupeeSign className="w-4 h-4 text-[#F57C00]" />
                                Fees
                            </label>
                            <input
                                type="text"
                                value={program.fees}
                                onChange={(e) => {
                                    const updatedPrograms = [...formData.programs];
                                    updatedPrograms[index] = { ...program, fees: e.target.value };
                                    setFormData((prev: any) => ({ ...prev, programs: updatedPrograms }));
                                }}
                                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                                placeholder="e.g., ₹1.61 Lakhs - 2.42 Lakhs"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                                Eligibility
                            </label>
                            <input
                                type="text"
                                value={program.eligibility}
                                onChange={(e) => {
                                    const updatedPrograms = [...formData.programs];
                                    updatedPrograms[index] = { ...program, eligibility: e.target.value };
                                    setFormData((prev: any) => ({ ...prev, programs: updatedPrograms }));
                                }}
                                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                                placeholder="e.g., 10+2 (PCM) with 45%"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#0B3C5D] mb-2 flex items-center gap-2">
                                <FaCalendarAlt className="w-4 h-4 text-[#F57C00]" />
                                Application Date
                            </label>
                            <input
                                type="text"
                                value={program.applicationDate}
                                onChange={(e) => {
                                    const updatedPrograms = [...formData.programs];
                                    updatedPrograms[index] = { ...program, applicationDate: e.target.value };
                                    setFormData((prev: any) => ({ ...prev, programs: updatedPrograms }));
                                }}
                                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                                placeholder="e.g., 22 Aug 2025"
                            />
                        </div>
                    </div>
                </div>
            ))}

            <button
                type="button"
                onClick={() => {
                    setFormData((prev: any) => ({
                        ...prev,
                        programs: [...prev.programs, {
                            name: '',
                            views: '',
                            interest: '',
                            fees: '',
                            eligibility: '',
                            applicationDate: ''
                        }]
                    }));
                }}
                className="w-full px-5 py-3 bg-[#F57C00] text-white rounded-lg hover:bg-[#E67300] transition-colors flex items-center justify-center gap-2 font-medium"
            >
                <FaPlus className="w-4 h-4" /> Add Program
            </button>
        </div>
    );
};

export default ProgramsForm;
