import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Save, X, Loader2, AlertCircle, CheckCircle2,
    Building2, MapPin, GraduationCap, DollarSign,
    Image as ImageIcon, Info, Home
} from 'lucide-react';
import axios from 'axios';
import WysiwygEditor from '../../components/forms/WysiwygEditor';
import CourseManager from './components/CourseManager';
import HostelManager from './components/HostelManager';
import { states, getCitiesByState } from '../../data/locations';

const EditCollege = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [hasChanges, setHasChanges] = useState(false);
    const [streams, setStreams] = useState([]);

    const [formData, setFormData] = useState({
        // General
        name: '',
        shortName: '',
        ownership: '',
        established: '',
        rating: 0,
        description: '',

        // Location
        location: {
            city: '',
            state: '',
            address: '',
            mapLink: ''
        },

        // Academics
        stream: '',
        coursesOffered: 0,
        specializations: [],
        examsAccepted: [],
        programs: [], // Detailed course information

        // Fees & Placements
        fees: {
            min: 0,
            max: 0
        },
        placements: {
            medianSalary: 0,
            rating: 0
        },

        // Media
        logo: '',
        heroBackground: '',

        // Contact
        contact: {
            phone: '',
            email: '',
            website: ''
        },

        // Hostel
        hostel: []
    });

    // Fetch streams and college data
    useEffect(() => {
        fetchStreams();
        fetchCollege();
    }, [id]);

    const fetchStreams = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            const response = await axios.get(`${import.meta.env.VITE_API_URL}/admin/streams`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (response.data.success) {
                setStreams(response.data.data);
            }
        } catch (err) {
            console.error('Failed to fetch streams:', err);
        }
    };

    const fetchCollege = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('adminToken');
            const response = await axios.get(`${import.meta.env.VITE_API_URL}/admin/colleges/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (response.data.success) {
                setFormData(response.data.data);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch college data');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        // Handle nested objects
        if (name.includes('.')) {
            const [parent, child] = name.split('.');
            setFormData(prev => ({
                ...prev,
                [parent]: {
                    ...prev[parent],
                    [child]: value
                }
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }

        setHasChanges(true);
        setSuccess('');
    };

    const handleArrayChange = (field, value) => {
        const array = value.split(',').map(item => item.trim()).filter(Boolean);
        setFormData(prev => ({
            ...prev,
            [field]: array
        }));
        setHasChanges(true);
        setSuccess('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');
        setSuccess('');

        try {
            const token = localStorage.getItem('adminToken');
            const response = await axios.put(
                `${import.meta.env.VITE_API_URL}/admin/colleges/${id}`,
                formData,
                { headers: { Authorization: `Bearer ${token}` } }
            );

            if (response.data.success) {
                setSuccess('College updated successfully!');
                setHasChanges(false);

                // Scroll to top to show success message
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update college');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } finally {
            setSaving(false);
        }
    };

    const handleCancel = () => {
        if (hasChanges) {
            if (window.confirm('You have unsaved changes. Are you sure you want to leave?')) {
                navigate('/admin/colleges');
            }
        } else {
            navigate('/admin/colleges');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="w-12 h-12 animate-spin text-[#F57C00] mx-auto mb-4" />
                    <p className="text-gray-600">Loading college data...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Sticky Header */}
            <div className="sticky top-0 z-10 bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-[#0B3C5D]">
                                Edit College
                            </h1>
                            <p className="text-sm text-gray-600 mt-1">{formData.name}</p>
                        </div>
                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={handleCancel}
                                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
                            >
                                <X className="w-4 h-4" />
                                Cancel
                            </button>
                            <button
                                onClick={handleSubmit}
                                disabled={saving || !hasChanges}
                                className="px-6 py-2 bg-gradient-to-r from-[#F57C00] to-[#E67300] text-white font-semibold rounded-lg hover:from-[#E67300] hover:to-[#D66300] transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                {saving ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <Save className="w-4 h-4" />
                                        Save Changes
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Success/Error Messages */}
            {(success || error) && (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
                    {success && (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
                            <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                            <p className="text-green-700 font-medium">{success}</p>
                        </div>
                    )}
                    {error && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
                            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                            <p className="text-red-700">{error}</p>
                        </div>
                    )}
                </div>
            )}

            {/* Form Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* General Information */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center gap-2 mb-6">
                            <Building2 className="w-5 h-5 text-[#F57C00]" />
                            <h2 className="text-xl font-bold text-gray-900">General Information</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    College Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Short Name
                                </label>
                                <input
                                    type="text"
                                    name="shortName"
                                    value={formData.shortName || ''}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Ownership <span className="text-red-500">*</span>
                                </label>
                                <select
                                    name="ownership"
                                    value={formData.ownership}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                >
                                    <option value="">Select Ownership</option>
                                    <option value="Government">Government</option>
                                    <option value="Private">Private</option>
                                    <option value="Semi-Government">Semi-Government</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Established Year
                                </label>
                                <input
                                    type="text"
                                    name="established"
                                    value={formData.established || ''}
                                    onChange={handleChange}
                                    placeholder="e.g., 1995"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Rating (0-5)
                                </label>
                                <input
                                    type="number"
                                    name="rating"
                                    value={formData.rating}
                                    onChange={handleChange}
                                    min="0"
                                    max="5"
                                    step="0.1"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Stream <span className="text-red-500">*</span>
                                </label>
                                <select
                                    name="stream"
                                    value={formData.stream}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                >
                                    <option value="">Select Stream</option>
                                    {streams.map(stream => (
                                        <option key={stream._id} value={stream.id}>
                                            {stream.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <WysiwygEditor
                                    label="Description"
                                    value={formData.description || ''}
                                    onChange={(e) => handleChange({ target: { name: 'description', value: e.target.value } })}
                                    placeholder="Write a detailed description about the college. Use the rich text editor toolbar to format your content with headings, bold, colors, lists, and more..."
                                />
                            </div>
                        </div>
                    </div>

                    {/* Location */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center gap-2 mb-6">
                            <MapPin className="w-5 h-5 text-[#F57C00]" />
                            <h2 className="text-xl font-bold text-gray-900">Location</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    State <span className="text-red-500">*</span>
                                </label>
                                <select
                                    name="location.state"
                                    value={formData.location?.state || ''}
                                    onChange={(e) => {
                                        handleChange(e);
                                        // Clear city when state changes
                                        handleChange({ target: { name: 'location.city', value: '' } });
                                    }}
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                >
                                    <option value="">Select State</option>
                                    {states.map(state => (
                                        <option key={state} value={state}>{state}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    City <span className="text-red-500">*</span>
                                </label>
                                <select
                                    name="location.city"
                                    value={formData.location?.city || ''}
                                    onChange={handleChange}
                                    required
                                    disabled={!formData.location?.state}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] disabled:bg-gray-100 disabled:cursor-not-allowed"
                                >
                                    <option value="">Select City</option>
                                    {formData.location?.state && getCitiesByState(formData.location.state).map(city => (
                                        <option key={city} value={city}>{city}</option>
                                    ))}
                                </select>
                                {!formData.location?.state && (
                                    <p className="text-xs text-gray-500 mt-1">Please select a state first</p>
                                )}
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Full Address
                                </label>
                                <textarea
                                    name="location.address"
                                    value={formData.location?.address || ''}
                                    onChange={handleChange}
                                    rows="2"
                                    placeholder="e.g., NH-1, GT Road, Phagwara, Punjab - 144401"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                />
                                <p className="text-xs text-gray-500 mt-1">This address will be displayed on the college details page</p>
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Google Maps Link
                                </label>
                                <input
                                    type="url"
                                    name="location.mapLink"
                                    value={formData.location?.mapLink || ''}
                                    onChange={handleChange}
                                    placeholder="Paste Google Maps link here (e.g., https://maps.google.com/...)"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                />
                                <p className="text-xs text-gray-500 mt-1">Users can click "Get Direction" to open this location in Google Maps</p>
                            </div>
                        </div>
                    </div>

                    {/* Course Categories & Programs (Unified Section) */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center gap-2 mb-4">
                            <GraduationCap className="w-5 h-5 text-[#F57C00]" />
                            <h2 className="text-xl font-bold text-gray-900">Course Categories & Programs</h2>
                        </div>

                        <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                            <p className="text-sm text-blue-800">
                                <strong>How it works:</strong> First, add a course category (e.g., BTech, MSc, MBA).
                                Then add specific courses under each category with their individual fees, placement ratings, and other details.
                            </p>
                        </div>

                        <CourseManager
                            programs={formData.programs || []}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Hostel & Accommodation */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center gap-2 mb-6">
                            <Home className="w-5 h-5 text-[#F57C00]" />
                            <h2 className="text-xl font-bold text-gray-900">Hostel & Accommodation</h2>
                        </div>

                        <HostelManager
                            hostels={formData.hostel || []}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Media */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center gap-2 mb-6">
                            <ImageIcon className="w-5 h-5 text-[#F57C00]" />
                            <h2 className="text-xl font-bold text-gray-900">Media</h2>
                        </div>

                        <div className="grid grid-cols-1 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Logo URL
                                </label>
                                <input
                                    type="url"
                                    name="logo"
                                    value={formData.logo || ''}
                                    onChange={handleChange}
                                    placeholder="https://example.com/logo.png"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                />
                                {formData.logo && (
                                    <img
                                        src={formData.logo}
                                        alt="Logo preview"
                                        className="mt-2 h-16 object-contain border border-gray-200 rounded p-2"
                                        onError={(e) => e.target.style.display = 'none'}
                                    />
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Hero Background URL
                                </label>
                                <input
                                    type="url"
                                    name="heroBackground"
                                    value={formData.heroBackground || ''}
                                    onChange={handleChange}
                                    placeholder="https://example.com/hero.jpg"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                />
                                {formData.heroBackground && (
                                    <img
                                        src={formData.heroBackground}
                                        alt="Hero preview"
                                        className="mt-2 h-32 w-full object-cover border border-gray-200 rounded"
                                        onError={(e) => e.target.style.display = 'none'}
                                    />
                                )}
                            </div>
                        </div>
                    </div >

                    {/* Contact Information */}
                    < div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6" >
                        <div className="flex items-center gap-2 mb-6">
                            <Info className="w-5 h-5 text-[#F57C00]" />
                            <h2 className="text-xl font-bold text-gray-900">Contact Information</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Phone
                                </label>
                                <input
                                    type="tel"
                                    name="contact.phone"
                                    value={formData.contact?.phone || ''}
                                    onChange={handleChange}
                                    placeholder="+91 1234567890"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="contact.email"
                                    value={formData.contact?.email || ''}
                                    onChange={handleChange}
                                    placeholder="info@college.edu"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Website
                                </label>
                                <input
                                    type="url"
                                    name="contact.website"
                                    value={formData.contact?.website || ''}
                                    onChange={handleChange}
                                    placeholder="https://www.college.edu"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                />
                            </div>
                        </div>
                    </div >

                    {/* Bottom Action Buttons */}
                    < div className="flex justify-end gap-3 pt-6 border-t border-gray-200" >
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={saving || !hasChanges}
                            className="px-8 py-2 bg-gradient-to-r from-[#F57C00] to-[#E67300] text-white font-semibold rounded-lg hover:from-[#E67300] hover:to-[#D66300] transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {saving ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div >
                </form >
            </div >
        </div >
    );
};

export default EditCollege;
