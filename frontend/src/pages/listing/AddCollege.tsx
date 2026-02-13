import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUniversity, FaPhone, FaGraduationCap, FaArrowRight, FaArrowLeft, FaCheck } from 'react-icons/fa';
import BasicInfoForm from './components/BasicInfoForm';
import ContactAddressForm from './components/ContactAddressForm';
import ProgramsForm from './components/ProgramsForm';
// Other form components - commented out for now (3-step wizard)
// import AdmissionForm from './components/AdmissionForm';
// import FacilitiesForm from './components/FacilitiesForm';
// import AcademicsForm from './components/AcademicsForm';
// import MediaGalleryForm from './components/MediaGalleryForm';
// import HostelForm from './components/HostelForm';
import { CollegeFormData } from './types';
import { collegesAPI } from '../../services/api';

/**
 * Auto-derive stream from programs based on program names
 */
const deriveStreamFromPrograms = (programs: any[]): string => {
    if (!programs || programs.length === 0) {
        return 'general';
    }

    const streamPatterns: Record<string, string[]> = {
        'engineering': ['b.tech', 'btech', 'm.tech', 'mtech', 'be', 'me', 'engineering'],
        'management': ['mba', 'bba', 'pgdm', 'management'],
        'medical': ['mbbs', 'md', 'ms', 'bds', 'medical', 'medicine'],
        'pharmacy': ['b.pharm', 'bpharm', 'm.pharm', 'mpharm', 'pharmacy'],
        'law': ['llb', 'll.b', 'llm', 'll.m', 'law'],
        'science': ['bsc', 'b.sc', 'msc', 'm.sc', 'science'],
        'commerce': ['bcom', 'b.com', 'mcom', 'm.com', 'commerce'],
        'arts': ['ba', 'b.a', 'ma', 'm.a', 'arts'],
        'computer-application': ['bca', 'b.c.a', 'mca', 'm.c.a'],
        'architecture': ['b.arch', 'barch', 'm.arch', 'march', 'architecture'],
    };

    const streamCounts: Record<string, number> = {};

    programs.forEach(program => {
        const programName = program.name?.toLowerCase() || '';
        for (const [stream, patterns] of Object.entries(streamPatterns)) {
            if (patterns.some(pattern => programName.includes(pattern))) {
                streamCounts[stream] = (streamCounts[stream] || 0) + 1;
            }
        }
    });

    const sortedStreams = Object.entries(streamCounts).sort((a, b) => b[1] - a[1]);
    return sortedStreams.length > 0 ? sortedStreams[0][0] : 'general';
};

const AddCollege: React.FC = () => {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState<CollegeFormData>({
        basicInfo: {
            name: '',
            shortName: '',
            established: '',
            students: '',
            rating: '',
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
        location: {
            state: '',
            city: '',
            address: '',
            mapLink: '',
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
                    ...(prev as any)[keys[0]],
                    [keys[1]]: value
                }
            }));
        }
    };

    const handleNestedInputChange = (parent: string, field: string, value: any) => {
        setFormData(prev => ({
            ...prev,
            [parent]: {
                ...(prev as any)[parent],
                [field]: value
            }
        }));
    };

    // Validation for each step
    const validateStep = (step: number): boolean => {
        if (step === 1) {
            // Basic Info validation
            if (!formData.basicInfo.name?.trim()) {
                alert('Please enter college name');
                return false;
            }
            if (!formData.basicInfo.type?.trim()) {
                alert('Please select ownership type');
                return false;
            }
            return true;
        } else if (step === 2) {
            // Contact & Address validation
            if (!formData.contact.phone?.trim()) {
                alert('Please enter phone number');
                return false;
            }
            if (!formData.contact.email?.trim()) {
                alert('Please enter email');
                return false;
            }
            if (!formData.location.state?.trim() || !formData.location.city?.trim()) {
                alert('Please select both state and city');
                return false;
            }
            return true;
        } else if (step === 3) {
            // Programs validation
            if (formData.programs.length === 0) {
                alert('Please add at least one program');
                return false;
            }
            return true;
        }
        return true;
    };

    const handleNext = () => {
        if (validateStep(currentStep)) {
            setCurrentStep(prev => Math.min(prev + 1, 3));
        }
    };

    const handlePrevious = () => {
        setCurrentStep(prev => Math.max(prev - 1, 1));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateStep(currentStep)) {
            return;
        }

        setIsSubmitting(true);

        try {
            const ownershipRaw = formData.basicInfo.type?.trim();
            const normalizedOwnership = ownershipRaw.toLowerCase().includes('semi')
                ? 'Semi-Government'
                : ownershipRaw.toLowerCase().includes('gov')
                    ? 'Government'
                    : 'Private';

            const transformedData = {
                name: formData.basicInfo.name,
                shortName: formData.basicInfo.shortName,
                location: {
                    city: formData.location.city,
                    state: formData.location.state
                },
                established: formData.basicInfo.established,
                students: formData.basicInfo.students,
                stream: deriveStreamFromPrograms(formData.programs),
                ownership: normalizedOwnership,
                rating: parseFloat(formData.basicInfo.rating) || 0,
                description: formData.basicInfo.description,
                logo: formData.basicInfo.image,
                heroBackground: formData.basicInfo.heroBackground,
                contact: formData.contact,
                fullAddress: formData.location.address,
                mapLink: formData.location.mapLink,
                programs: formData.programs,
                specializations: formData.programs.map(p => p.name).filter(Boolean),
                coursesOffered: formData.programs.length,
            };

            const response = await collegesAPI.create(transformedData);
            console.log('College created successfully:', response.data);
            alert('College listing created successfully!');
            navigate('/');
        } catch (error: any) {
            console.error('Error creating college:', error);
            alert(error.response?.data?.message || 'Failed to create college listing. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const steps = [
        { number: 1, title: 'Basic Information', icon: FaUniversity },
        { number: 2, title: 'Contact & Address', icon: FaPhone },
        { number: 3, title: 'Programs', icon: FaGraduationCap },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 py-8">
            <div className="max-w-5xl mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-[#0B3C5D] mb-2">Add New College</h1>
                    <p className="text-gray-600">Complete the form step by step to list your college</p>
                </div>

                {/* Step Indicators */}
                <div className="mb-8">
                    <div className="flex items-center justify-between max-w-3xl mx-auto">
                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            const isActive = currentStep === step.number;
                            const isCompleted = currentStep > step.number;

                            return (
                                <React.Fragment key={step.number}>
                                    <div className="flex flex-col items-center flex-1">
                                        <div
                                            className={`w-16 h-16 rounded-full flex items-center justify-center mb-2 transition-all ${isCompleted
                                                ? 'bg-green-500 text-white'
                                                : isActive
                                                    ? 'bg-[#F57C00] text-white ring-4 ring-orange-200'
                                                    : 'bg-gray-200 text-gray-500'
                                                }`}
                                        >
                                            {isCompleted ? (
                                                <FaCheck className="w-6 h-6" />
                                            ) : (
                                                <Icon className="w-6 h-6" />
                                            )}
                                        </div>
                                        <div className="text-center">
                                            <p className={`text-sm font-semibold ${isActive ? 'text-[#F57C00]' : 'text-gray-600'}`}>
                                                Step {step.number}
                                            </p>
                                            <p className={`text-xs ${isActive ? 'text-[#0B3C5D]' : 'text-gray-500'}`}>
                                                {step.title}
                                            </p>
                                        </div>
                                    </div>
                                    {index < steps.length - 1 && (
                                        <div className={`flex-1 h-1 mx-4 mb-12 ${isCompleted ? 'bg-green-500' : 'bg-gray-200'}`} />
                                    )}
                                </React.Fragment>
                            );
                        })}
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit}>
                    <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
                        {currentStep === 1 && (
                            <BasicInfoForm
                                formData={formData}
                                handleInputChange={handleInputChange}
                            />
                        )}

                        {/* Step 2: Contact & Address */}
                        {currentStep === 2 && (
                            <ContactAddressForm
                                formData={formData}
                                handleNestedInputChange={handleNestedInputChange}
                            />
                        )}

                        {/* Step 3: Programs */}
                        {currentStep === 3 && (
                            <ProgramsForm
                                formData={formData}
                                setFormData={setFormData}
                            />
                        )}

                        {/* COMMENTED OUT - Future Steps (Step 4-8) */}
                        {/* 
                        {currentStep === 4 && (
                            <AdmissionForm
                                formData={formData}
                                handleInputChange={handleInputChange}
                            />
                        )}

                        {currentStep === 5 && (
                            <FacilitiesForm
                                formData={formData}
                                handleInputChange={handleInputChange}
                            />
                        )}

                        {currentStep === 6 && (
                            <AcademicsForm
                                formData={formData}
                                handleInputChange={handleInputChange}
                                handleNestedInputChange={handleNestedInputChange}
                            />
                        )}

                        {currentStep === 7 && (
                            <MediaGalleryForm
                                formData={formData}
                                setFormData={setFormData}
                            />
                        )}

                        {currentStep === 8 && (
                            <HostelForm
                                formData={formData}
                                handleNestedInputChange={handleNestedInputChange}
                            />
                        )}
                        */}
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex justify-between items-center bg-white rounded-2xl shadow-xl p-6">
                        <button
                            type="button"
                            onClick={handlePrevious}
                            disabled={currentStep === 1}
                            className={`px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all ${currentStep === 1
                                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                : 'bg-gray-500 text-white hover:bg-gray-600'
                                }`}
                        >
                            <FaArrowLeft className="w-4 h-4" />
                            Previous
                        </button>

                        <div className="text-center">
                            <p className="text-sm text-gray-600">
                                Step {currentStep} of {steps.length}
                            </p>
                        </div>

                        {currentStep < 3 ? (
                            <button
                                type="button"
                                onClick={handleNext}
                                className="px-6 py-3 bg-[#F57C00] text-white rounded-lg font-medium hover:bg-[#E67300] transition-all flex items-center gap-2"
                            >
                                Next
                                <FaArrowRight className="w-4 h-4" />
                            </button>
                        ) : (
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all ${isSubmitting
                                    ? 'bg-gray-400 cursor-not-allowed'
                                    : 'bg-green-600 hover:bg-green-700'
                                    } text-white`}
                            >
                                {isSubmitting ? (
                                    <>
                                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                        Submitting...
                                    </>
                                ) : (
                                    <>
                                        <FaCheck className="w-4 h-4" />
                                        Submit
                                    </>
                                )}
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddCollege;
