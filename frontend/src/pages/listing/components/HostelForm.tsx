import React from 'react';

interface HostelFormProps {
    formData: any;
    handleNestedInputChange: (parent: string, field: string, value: any) => void;
}

const HostelForm: React.FC<HostelFormProps> = ({ formData, handleNestedInputChange }) => {
    const calculateTotal = () => {
        const sem1 = parseFloat(formData.hostel.semester1Fee) || 0;
        const sem2 = parseFloat(formData.hostel.semester2Fee) || 0;
        const mess = parseFloat(formData.hostel.messCharges) || 0;
        const security = parseFloat(formData.hostel.securityFee) || 0;
        return sem1 + sem2 + mess + security;
    };

    const totalCost = calculateTotal();

    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-orange-50 p-4 rounded-lg border-l-4 border-[#F57C00]">
                <h3 className="text-lg font-bold text-[#0B3C5D] mb-1 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    Hostel Cost Calculator
                </h3>
                <p className="text-sm text-gray-600">Calculate hostel costs for students</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Gender
                    </label>
                    <select
                        value={formData.hostel.gender}
                        onChange={(e) => handleNestedInputChange('hostel', 'gender', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                    >
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Coed">Coed</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                        Hostel Location
                    </label>
                    <select
                        value={formData.hostel.location}
                        onChange={(e) => handleNestedInputChange('hostel', 'location', e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                    >
                        <option value="Inside Campus">Inside Campus</option>
                        <option value="Outside Campus">Outside Campus</option>
                    </select>
                    <p className="text-xs text-gray-500 mt-1">Choose where the hostel is located</p>
                </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                            Fee Type
                        </label>
                        <select
                            value={formData.hostel.feeType}
                            onChange={(e) => handleNestedInputChange('hostel', 'feeType', e.target.value)}
                            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all bg-white"
                        >
                            <option value="Semester-wise">Semester-wise</option>
                            <option value="Annual">Annual</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                            Room Type
                        </label>
                        <select
                            value={formData.hostel.roomType}
                            onChange={(e) => handleNestedInputChange('hostel', 'roomType', e.target.value)}
                            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all bg-white"
                        >
                            <option value="">Select</option>
                            <option value="Single Room">Single Room</option>
                            <option value="Double Sharing">Double Sharing</option>
                            <option value="Triple Sharing">Triple Sharing</option>
                            <option value="Dormitory">Dormitory</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                            Semester 1 Fee (₹)
                        </label>
                        <input
                            type="number"
                            value={formData.hostel.semester1Fee}
                            onChange={(e) => handleNestedInputChange('hostel', 'semester1Fee', e.target.value)}
                            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all bg-white"
                            placeholder="e.g., 25000"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                            Semester 2 Fee (₹)
                        </label>
                        <input
                            type="number"
                            value={formData.hostel.semester2Fee}
                            onChange={(e) => handleNestedInputChange('hostel', 'semester2Fee', e.target.value)}
                            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all bg-white"
                            placeholder="e.g., 25000"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                            Mess Charges (per semester) (₹)
                        </label>
                        <input
                            type="number"
                            value={formData.hostel.messCharges}
                            onChange={(e) => handleNestedInputChange('hostel', 'messCharges', e.target.value)}
                            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all bg-white"
                            placeholder="e.g., 12000"
                        />
                        <p className="text-xs text-gray-500 mt-1">If mess is annual, put half in each semester</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                            Security / One-time (₹)
                        </label>
                        <input
                            type="number"
                            value={formData.hostel.securityFee}
                            onChange={(e) => handleNestedInputChange('hostel', 'securityFee', e.target.value)}
                            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all bg-white"
                            placeholder="e.g., 5000"
                        />
                    </div>
                </div>

                <div className="mt-6 pt-6 border-t-2 border-gray-300">
                    <div className="flex justify-between items-center bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg">
                        <span className="text-lg font-bold text-[#0B3C5D]">
                            Total {formData.hostel.location === 'Inside Campus' ? 'Inside-Campus' : 'Outside-Campus'} Cost
                        </span>
                        <span className="text-2xl font-extrabold text-green-600">
                            ₹{totalCost.toLocaleString()}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HostelForm;
