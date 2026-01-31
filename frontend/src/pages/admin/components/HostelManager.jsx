import React, { useState } from 'react';
import { Plus, Edit2, Trash2, X, Save, Home, Bed, Wifi, Coffee, Shield } from 'lucide-react';

const HostelManager = ({ hostels = [], onChange }) => {
    const [showForm, setShowForm] = useState(false);
    const [editingHostel, setEditingHostel] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        type: 'Co-ed',
        capacity: '',
        fees: { min: '', max: '', per: 'Year' },
        facilities: [],
        description: ''
    });

    const facilityOptions = [
        { id: 'wifi', label: 'Wi-Fi', icon: Wifi },
        { id: 'ac', label: 'AC Rooms', icon: Home },
        { id: 'mess', label: 'Mess/Canteen', icon: Coffee },
        { id: 'security', label: '24x7 Security', icon: Shield },
        { id: 'laundry', label: 'Laundry', icon: null },
        { id: 'gym', label: 'Gym', icon: null },
        { id: 'common_room', label: 'Common Room', icon: null }
    ];

    const handleAdd = () => {
        setEditingHostel(null);
        setFormData({
            name: '',
            type: 'Co-ed',
            capacity: '',
            fees: { min: '', max: '', per: 'Year' },
            facilities: [],
            description: ''
        });
        setShowForm(true);
    };

    const handleEdit = (hostel) => {
        setEditingHostel(hostel);
        setFormData({
            ...hostel,
            fees: hostel.fees || { min: '', max: '', per: 'Year' }
        });
        setShowForm(true);
    };

    const handleDelete = (index) => {
        if (window.confirm('Are you sure you want to delete this hostel?')) {
            const updated = hostels.filter((_, i) => i !== index);
            onChange({ target: { name: 'hostel', value: updated } });
        }
    };

    const handleSave = () => {
        if (!formData.name) {
            alert('Please enter hostel name');
            return;
        }

        let updated;
        if (editingHostel) {
            updated = hostels.map(h => h === editingHostel ? formData : h);
        } else {
            updated = [...hostels, formData];
        }

        onChange({ target: { name: 'hostel', value: updated } });
        setShowForm(false);
    };

    const toggleFacility = (facility) => {
        setFormData(prev => {
            const facilities = prev.facilities.includes(facility)
                ? prev.facilities.filter(f => f !== facility)
                : [...prev.facilities, facility];
            return { ...prev, facilities };
        });
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Hostels & Accommodation</h3>
                <button
                    onClick={handleAdd}
                    type="button"
                    className="flex items-center gap-2 px-4 py-2 bg-[#F57C00] text-white rounded-lg hover:bg-[#E67300] transition-colors"
                >
                    <Plus className="w-4 h-4" />
                    Add Hostel
                </button>
            </div>

            {/* Hostel List */}
            {hostels.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {hostels.map((hostel, index) => (
                        <div key={index} className="bg-white border border-gray-200 rounded-xl p-4 relative group">
                            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={() => handleEdit(hostel)}
                                    type="button"
                                    className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"
                                >
                                    <Edit2 className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => handleDelete(index)}
                                    type="button"
                                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="flex items-start gap-3 mb-3">
                                <div className="p-2 bg-orange-50 rounded-lg">
                                    <Home className="w-5 h-5 text-[#F57C00]" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">{hostel.name}</h4>
                                    <span className={`text-xs px-2 py-0.5 rounded-full ${hostel.type === 'Boys' ? 'bg-blue-100 text-blue-700' :
                                            hostel.type === 'Girls' ? 'bg-pink-100 text-pink-700' :
                                                'bg-purple-100 text-purple-700'
                                        }`}>
                                        {hostel.type}
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-2 text-sm text-gray-600">
                                <div className="flex justify-between">
                                    <span>Capacity:</span>
                                    <span className="font-medium text-gray-900">{hostel.capacity || 'N/A'} beds</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Fees:</span>
                                    <span className="font-medium text-gray-900">
                                        ₹{hostel.fees?.min || 0} - ₹{hostel.fees?.max || 0} / {hostel.fees?.per}
                                    </span>
                                </div>
                            </div>

                            {hostel.facilities?.length > 0 && (
                                <div className="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-2">
                                    {hostel.facilities.slice(0, 3).map((f, i) => (
                                        <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">
                                            {f}
                                        </span>
                                    ))}
                                    {hostel.facilities.length > 3 && (
                                        <span className="text-xs text-gray-500">+{hostel.facilities.length - 3} more</span>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                    <p className="text-gray-500">No hostels added yet</p>
                </div>
            )}

            {/* Add/Edit Modal */}
            {showForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
                        <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                            <h3 className="text-xl font-bold text-gray-900">
                                {editingHostel ? 'Edit Hostel' : 'Add New Hostel'}
                            </h3>
                            <button onClick={() => setShowForm(false)} type="button" className="p-2 hover:bg-gray-100 rounded-lg">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Hostel Name *</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="e.g., Boys Hostel Block A"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Type *</label>
                                    <select
                                        value={formData.type}
                                        onChange={e => setFormData({ ...formData, type: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                    >
                                        <option value="Boys">Boys</option>
                                        <option value="Girls">Girls</option>
                                        <option value="Co-ed">Co-ed</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Capacity (Beds)</label>
                                    <input
                                        type="number"
                                        value={formData.capacity}
                                        onChange={e => setFormData({ ...formData, capacity: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-gray-700">Fees Range</label>
                                <div className="grid grid-cols-3 gap-3">
                                    <input
                                        type="number"
                                        placeholder="Min"
                                        value={formData.fees.min}
                                        onChange={e => setFormData({ ...formData, fees: { ...formData.fees, min: e.target.value } })}
                                        className="px-3 py-2 border border-gray-300 rounded-lg"
                                    />
                                    <input
                                        type="number"
                                        placeholder="Max"
                                        value={formData.fees.max}
                                        onChange={e => setFormData({ ...formData, fees: { ...formData.fees, max: e.target.value } })}
                                        className="px-3 py-2 border border-gray-300 rounded-lg"
                                    />
                                    <select
                                        value={formData.fees.per}
                                        onChange={e => setFormData({ ...formData, fees: { ...formData.fees, per: e.target.value } })}
                                        className="px-3 py-2 border border-gray-300 rounded-lg"
                                    >
                                        <option value="Year">Per Year</option>
                                        <option value="Semester">Per Sem</option>
                                        <option value="Month">Per Month</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Facilities</label>
                                <div className="grid grid-cols-2 gap-2">
                                    {facilityOptions.map(option => (
                                        <label key={option.id} className="flex items-center gap-2 p-2 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                                            <input
                                                type="checkbox"
                                                checked={formData.facilities.includes(option.label)}
                                                onChange={() => toggleFacility(option.label)}
                                                className="rounded text-[#F57C00] focus:ring-[#F57C00]"
                                            />
                                            <span className="text-sm text-gray-700">{option.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    rows="3"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                ></textarea>
                            </div>
                        </div>

                        <div className="bg-gray-50 border-t border-gray-200 px-6 py-4 flex justify-end gap-3">
                            <button
                                onClick={() => setShowForm(false)}
                                type="button"
                                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                type="button"
                                className="flex items-center gap-2 px-6 py-2 bg-[#F57C00] text-white rounded-lg hover:bg-[#E67300]"
                            >
                                <Save className="w-4 h-4" />
                                {editingHostel ? 'Update Hostel' : 'Add Hostel'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default HostelManager;
