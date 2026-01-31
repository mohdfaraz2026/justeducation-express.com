import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUniversity, FaPhone, FaGraduationCap, FaHospitalAlt, FaBook, FaImage, FaDoorOpen, FaChalkboardTeacher } from 'react-icons/fa';
import BasicInfoForm from './components/BasicInfoForm';
import ContactAddressForm from './components/ContactAddressForm';
import AdmissionForm from './components/AdmissionForm';
import FacilitiesForm from './components/FacilitiesForm';
import AcademicsForm from './components/AcademicsForm';
import MediaGalleryForm from './components/MediaGalleryForm';
import HostelForm from './components/HostelForm';
import ProgramsForm from './components/ProgramsForm';
import { CollegeFormData } from './types';
import { collegesAPI } from '../../services/api';

const AddCollege: React.FC = () => {
    const navigate = useNavigate();
    const [activeSection, setActiveSection] = useState('basic');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState<CollegeFormData>({
        basicInfo: {
            name: '',
            shortName: '',
            location: '',
            latitude: '',
            longitude: '',
            established: '',
            students: '',
            rating: '',
            stream: '',
            type: '',
            description: '',
            image: '',
            heroBackground: '',
        },
        contact: {
            phone: '',
            email: '',
            website: '',
        },
        address: {
            collegeAddress: '',
            officeAddress: '',
            officePhone: '',
            officeFax: '',
            officeEmail: '',
            officeWebsite: '',
        },
        admissionProcess: [''],
        eligibility: [''],
        facilities: [''],
        quickFacts: {
            type: '',
            gender: 'Coed',
            programs: '',
            academicSession: '',
            medium: 'English',
            campusType: 'Residential',
            campusSize: '',
            studentTeacherRatio: '',
        },
        languages: ['English'],
        foodDetails: {
            vegetarian: true,
            nonVegetarian: false,
            description: '',
        },
        rankings: {
            worldRank: '',
            indiaRank: '',
        },
        studyOptions: {
            online: false,
            partTime: false,
            fullTime: true,
        },
        features: {
            featured: false,
            scholarship: false,
            approvedBy: '',
        },
        mediaGallery: [],
        hostel: {
            gender: '',
            location: 'Inside Campus',
            feeType: 'Semester-wise',
            roomType: '',
            semester1Fee: '',
            semester2Fee: '',
            messCharges: '',
            securityFee: '',
        },
        programs: [],
    });

    const handleInputChange = (field: string, value: any) => {
        const keys = field.split('.');
        if (keys.length === 1) {
            setFormData(prev => ({
                ...prev,
                [field]: value
            }));
        } else if (keys.length === 2) {
            setFormData(prev => ({
                ...prev,
                [keys[0]]: {
                    ...(prev[keys[0] as keyof CollegeFormData] as any),
                    [keys[1]]: value
                }
            }));
        }
    };

    const handleNestedInputChange = (parent: string, field: string, value: any) => {
        setFormData(prev => ({
            ...prev,
            [parent]: {
                ...(prev[parent as keyof CollegeFormData] as any),
                [field]: value
            }
        }));
    };

    const handleArrayInputChange = (field: string, index: number, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: (prev[field as keyof CollegeFormData] as string[]).map((item: string, i: number) =>
                i === index ? value : item
            )
        }));
    };

    const addArrayItem = (field: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: [...(prev[field as keyof CollegeFormData] as string[]), '']
        }));
    };

    const removeArrayItem = (field: string, index: number) => {
        setFormData(prev => ({
            ...prev,
            [field]: (prev[field as keyof CollegeFormData] as string[]).filter((_: string, i: number) => i !== index)
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            if (!formData.basicInfo.stream?.trim()) {
                alert('Please select a stream.');
                setIsSubmitting(false);
                return;
            }

            const ownershipRaw = formData.basicInfo.type?.trim();
            if (!ownershipRaw) {
                alert('Please select ownership (Private / Government / Semi-Government).');
                setIsSubmitting(false);
                return;
            }

            const locationParts = (formData.basicInfo.location || '').split(',');
            const city = locationParts[0]?.trim() || '';
            const state = locationParts[1]?.trim() || '';
            if (!city || !state) {
                alert('Please enter location in format: City, State');
                setIsSubmitting(false);
                return;
            }

            const normalizedOwnership = ownershipRaw.toLowerCase().includes('semi')
                ? 'Semi-Government'
                : ownershipRaw.toLowerCase().includes('gov')
                    ? 'Government'
                    : 'Private';

            // Validate coordinates if provided
            if (formData.basicInfo.latitude && formData.basicInfo.longitude) {
                const lat = parseFloat(formData.basicInfo.latitude);
                const lng = parseFloat(formData.basicInfo.longitude);

                if (isNaN(lat) || isNaN(lng)) {
                    alert('Please enter valid numeric values for latitude and longitude.');
                    setIsSubmitting(false);
                    return;
                }

                if (lat < -90 || lat > 90) {
                    alert('Latitude must be between -90 and 90 degrees.');
                    setIsSubmitting(false);
                    return;
                }

                if (lng < -180 || lng > 180) {
                    alert('Longitude must be between -180 and 180 degrees.');
                    setIsSubmitting(false);
                    return;
                }
            }

            // Transform form data to match College model
            const transformedData = {
                // Basic Information
                name: formData.basicInfo.name,
                shortName: formData.basicInfo.shortName,
                location: {
                    city,
                    state
                },
                latitude: formData.basicInfo.latitude,
                longitude: formData.basicInfo.longitude,
                established: formData.basicInfo.established,
                students: formData.basicInfo.students,
                stream: formData.basicInfo.stream, // Use selected stream
                ownership: normalizedOwnership,
                rating: parseFloat(formData.basicInfo.rating) || 0,
                description: formData.basicInfo.description,
                logo: formData.basicInfo.image,
                heroBackground: formData.basicInfo.heroBackground,

                // Contact Information
                contact: formData.contact,

                // Address Details
                address: formData.address,

                // Admission Details
                admissionProcess: formData.admissionProcess.filter(item => item.trim() !== ''),
                eligibility: formData.eligibility.filter(item => item.trim() !== ''),

                // Facilities
                facilities: formData.facilities.filter(item => item.trim() !== ''),

                // Programs and Courses
                programs: formData.programs,
                specializations: formData.programs.map(p => p.name).filter(Boolean),
                coursesOffered: formData.programs.length,
                examsAccepted: [], // Can be added to form if needed

                // Fees (calculate from programs)
                fees: {
                    min: formData.programs.length > 0
                        ? Math.min(...formData.programs.map(p => parseFloat(p.fees) || 0).filter(f => f > 0))
                        : 0,
                    max: formData.programs.length > 0
                        ? Math.max(...formData.programs.map(p => parseFloat(p.fees) || 0))
                        : 0
                },

                // Placements (default values)
                placements: {
                    medianSalary: 0,
                    rating: 0
                },

                // Quick Facts
                quickFacts: formData.quickFacts,

                // Languages
                languages: formData.languages,

                // Food Details
                foodDetails: formData.foodDetails,

                // Rankings
                rankings: formData.rankings,

                // Study Options
                studyOptions: formData.studyOptions,

                // Features
                features: formData.features,

                // Media Gallery - Clean up and format for backend
                mediaGallery: formData.mediaGallery
                    .filter((media: any) => media.src && media.src.trim() !== '') // Only include items with valid src
                    .map((media: any) => ({
                        type: media.type,
                        src: media.src,
                        alt: media.alt || '',
                        thumbnail: media.thumbnail || '',
                        isUploaded: media.isUploaded || false,
                        filename: media.filename || '',
                        category: media.category || 'gallery'
                        // Remove temporary fields like _uploadMode and _filePreview
                    })),

                // Hostel Information
                hostel: formData.hostel,

                // Active status
                isActive: true
            };

            console.log('Transformed college data:', transformedData);

            // Make API call to save college (admin protected route)
            const result = await collegesAPI.create(transformedData);
            console.log('College added successfully:', result.data);

            // Show success message and redirect
            alert('College added successfully! It will now appear on the listing page.');
            // Redirect to the selected stream page
            const streamPath = formData.basicInfo.stream.toLowerCase().replace(/ /g, '-');
            navigate(`/filter/${streamPath}`);
        } catch (error) {
            console.error('Error adding college:', error);
            const axiosErrorMessage = (error as any)?.response?.data?.error || (error as any)?.response?.data?.message;
            alert(`Error adding college: ${axiosErrorMessage || (error instanceof Error ? error.message : 'Please try again.')}`);
        } finally {
            setIsSubmitting(false);
        }
    };

    const sections = [
        { id: 'basic', label: 'Basic Information', icon: FaUniversity },
        { id: 'contact', label: 'Contact & Address', icon: FaPhone },
        { id: 'admission', label: 'Admission Details', icon: FaGraduationCap },
        { id: 'facilities', label: 'Facilities', icon: FaHospitalAlt },
        { id: 'academics', label: 'Academics', icon: FaBook },
        { id: 'media', label: 'Media & Gallery', icon: FaImage },
        { id: 'hostel', label: 'Hostel', icon: FaDoorOpen },
        { id: 'programs', label: 'Programs', icon: FaChalkboardTeacher },
    ];

    const renderSection = () => {
        switch (activeSection) {
            case 'basic':
                return <BasicInfoForm formData={formData} handleInputChange={handleInputChange} />;
            case 'contact':
                return <ContactAddressForm formData={formData} handleNestedInputChange={handleNestedInputChange} />;
            case 'admission':
                return <AdmissionForm formData={formData} handleArrayInputChange={handleArrayInputChange} addArrayItem={addArrayItem} removeArrayItem={removeArrayItem} />;
            case 'facilities':
                return <FacilitiesForm formData={formData} handleArrayInputChange={handleArrayInputChange} handleNestedInputChange={handleNestedInputChange} addArrayItem={addArrayItem} removeArrayItem={removeArrayItem} />;
            case 'academics':
                return <AcademicsForm formData={formData} handleNestedInputChange={handleNestedInputChange} handleArrayInputChange={handleArrayInputChange} addArrayItem={addArrayItem} removeArrayItem={removeArrayItem} />;
            case 'media':
                return <MediaGalleryForm formData={formData} setFormData={setFormData} />;
            case 'hostel':
                return <HostelForm formData={formData} handleNestedInputChange={handleNestedInputChange} />;
            case 'programs':
                return <ProgramsForm formData={formData} setFormData={setFormData} />;
            default:
                return <BasicInfoForm formData={formData} handleInputChange={handleInputChange} />;
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-orange-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0B3C5D] to-[#0F4D73] text-white py-8 shadow-lg">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-extrabold mb-2 flex items-center gap-3">
                                <FaUniversity className="w-10 h-10" />
                                Add New College
                            </h1>
                            <p className="text-blue-100">Fill in the details to add a new college to the platform</p>
                        </div>
                        <button
                            onClick={() => navigate('/')}
                            className="px-6 py-3 bg-white text-[#0B3C5D] rounded-lg hover:bg-gray-100 transition-colors font-semibold"
                        >
                            ← Back to Home
                        </button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8">
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                        {/* Sidebar Navigation */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-xl shadow-lg p-4 sticky top-4">
                                <h3 className="text-lg font-bold text-[#0B3C5D] mb-4 pb-3 border-b-2 border-gray-200">
                                    Form Sections
                                </h3>
                                <nav className="space-y-2">
                                    {sections.map((section) => {
                                        const Icon = section.icon;
                                        return (
                                            <button
                                                key={section.id}
                                                type="button"
                                                onClick={() => setActiveSection(section.id)}
                                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium ${activeSection === section.id
                                                    ? 'bg-gradient-to-r from-[#F57C00] to-[#E67300] text-white shadow-md'
                                                    : 'text-gray-700 hover:bg-gray-100'
                                                    }`}
                                            >
                                                <Icon className="w-5 h-5" />
                                                <span className="text-sm">{section.label}</span>
                                            </button>
                                        );
                                    })}
                                </nav>
                            </div>
                        </div>

                        {/* Main Content */}
                        <div className="lg:col-span-3">
                            <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                                {renderSection()}
                            </div>

                            {/* Submit Button */}
                            <div className="mt-6 flex gap-4">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex-1 px-8 py-4 bg-gradient-to-r from-[#F57C00] to-[#E67300] text-white rounded-lg hover:from-[#E67300] hover:to-[#D56200] transition-all font-bold text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? 'Submitting...' : 'Submit College'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => navigate('/')}
                                    className="px-8 py-4 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-bold"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddCollege;
