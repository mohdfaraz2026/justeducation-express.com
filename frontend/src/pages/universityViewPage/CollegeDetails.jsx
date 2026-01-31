import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { collegesAPI } from '../../services/api';

// Import components
import CollegeHeader from './components/CollegeHeader';
import TabNavigation from './components/TabNavigation';
import ContactSidebar from './components/ContactSidebar';
import OverviewSection from './components/OverviewSection';
import CoursesSection from './components/CoursesSection';
import PhotosSection from './components/PhotosSection';
import VideosSection from './components/VideosSection';
import ReviewsSection from './components/ReviewsSection';
import FAQSection from './components/FAQSection';
import FacilitiesSidebar from './components/FacilitiesSidebar';
import QuickFactsSidebar from './components/QuickFactsSidebar';
import GallerySidebar from './components/GallerySidebar';
import HostelSection from './components/HostelSection';

const CollegeDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // State
    const [college, setCollege] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState('Overview');
    const [reviews, setReviews] = useState([]);

    // Modal states
    const [showEnquiryModal, setShowEnquiryModal] = useState(false);
    const [showVisitScheduleModal, setShowVisitScheduleModal] = useState(false);
    const [showApplyModal, setShowApplyModal] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(null);

    // Tabs configuration
    const tabs = [
        'Overview',
        'Courses & Fees',
        'Hostel',
        'Photos',
        'Videos',
        'Reviews',
        'FAQ'
    ];

    // Fetch college data
    useEffect(() => {
        const fetchCollegeData = async () => {
            try {
                setLoading(true);
                const response = await collegesAPI.getById(id);
                setCollege(response.data.data);
                setError(null);
            } catch (err) {
                console.error('Error fetching college:', err);
                setError('Failed to load college details');
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchCollegeData();
        }
    }, [id]);

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Handle tab change with smooth scroll
    const handleTabChange = (tab) => {
        setActiveTab(tab);
        setTimeout(() => {
            const mainContent = document.querySelector('.container.mx-auto.px-2');
            if (mainContent) {
                const rect = mainContent.getBoundingClientRect();
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                const headerOffset = 120;
                const targetPosition = rect.top + scrollTop - headerOffset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }, 100);
    };

    // Handle download click
    const handleDownloadClick = (type) => {
        alert(`Downloading ${type}...`);
        // Implement actual download logic here
    };

    // Handle apply
    const handleApply = (courseName) => {
        setSelectedCourse(courseName);
        setShowApplyModal(true);
    };

    // Handle review submission
    const handleSubmitReview = (reviewData) => {
        const newReview = {
            ...reviewData,
            date: new Date().toLocaleDateString()
        };
        setReviews([newReview, ...reviews]);
    };

    // Prepare data for components
    const overviewData = college ? [
        {
            title: 'About',
            description: college.description || `${college.name} is a ${college.ownership} college located in ${college.location?.city}, ${college.location?.state}.`
        }
    ] : [];

    // Prepare courses data with categories
    const coursesData = college?.programs?.map((program, index) => ({
        id: program._id || `course-${index}`,
        name: program.name || program.courseName || 'Course Name',
        category: program.type || 'general',
        categoryName: program.type?.toUpperCase() || 'GENERAL',
        categoryDisplayName: program.typeDisplayName || '',
        rating: program.rating || 4.5,
        duration: program.duration || '4 Years',
        seatsOffered: program.seats || 50,
        examsAccepted: program.exams || college.examsAccepted || ['Entrance Exam'],
        medianSalary: program.medianSalary || '24 LPA',
        totalFees: {
            min: program.fees?.min || college.fees?.min || 30000,
            max: program.fees?.max || college.fees?.max || 60000,
            currency: 'INR'
        },
        eligibility: program.eligibility || '10+2 with relevant subjects',
        applicationDate: program.applicationDate || '15 Oct 2025',
        feeDetailsUrl: program.feeDetailsUrl || '#',
        brochureUrl: program.brochureUrl || '#'
    })) || [];

    const photosData = [
        {
            category: 'Campus',
            photos: college?.logo ? [college.logo] : []
        }
    ];

    const videosData = [];

    const faqData = [
        {
            question: 'What are the admission requirements?',
            answer: 'Admission requirements vary by course. Generally, you need to have completed 10+2 with relevant subjects and qualify in entrance exams.'
        },
        {
            question: 'What is the fee structure?',
            answer: `The fee structure ranges from ₹${(college?.fees?.min / 100000)?.toFixed(2)}L to ₹${(college?.fees?.max / 100000)?.toFixed(2)}L depending on the course.`
        }
    ];

    const facilitiesData = [
        'Library',
        'Computer Lab',
        'Sports Complex',
        'Hostel',
        'Cafeteria',
        'Wi-Fi Campus'
    ];

    const galleryImages = college?.logo ? [college.logo] : [];

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-orange-50 flex items-center justify-center px-4">
                <div className="text-center bg-white rounded-2xl shadow-sm border border-gray-200 p-8 w-full max-w-md">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0B3C5D] mx-auto mb-4"></div>
                    <p className="text-gray-700 font-semibold">Loading college details...</p>
                    <p className="text-gray-500 text-sm mt-1">Please wait a moment</p>
                </div>
            </div>
        );
    }

    if (error || !college) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-orange-50 flex items-center justify-center px-4">
                <div className="text-center bg-white rounded-2xl shadow-sm border border-gray-200 p-8 w-full max-w-lg">
                    <h2 className="text-2xl font-extrabold text-gray-900 mb-3">College Not Found</h2>
                    <p className="text-gray-600 mb-6">{error || 'The college you are looking for does not exist.'}</p>
                    <button
                        onClick={() => navigate('/')}
                        className="bg-[#0B3C5D] text-white px-6 py-2.5 rounded-lg hover:bg-[#072a3f] transition font-semibold"
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <CollegeHeader college={college} onDownloadClick={handleDownloadClick} />

            {/* Premium WhatsApp Floating Button */}
            <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-600 rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl hover:bg-green-700 transition-all hover:scale-110 group"
                aria-label="Contact on WhatsApp"
            >
                <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
            </a>

            {/* Tab Navigation */}
            <TabNavigation activeTab={activeTab} onTabChange={handleTabChange} tabs={tabs} />

            {/* Main Content */}
            <div className="container mx-auto px-4 max-w-7xl py-4 sm:py-6 lg:py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
                    {/* Left Column - Main Content */}
                    <div className="lg:col-span-2 space-y-3 sm:space-y-4 lg:space-y-6">
                        {activeTab === 'Overview' && (
                            <OverviewSection overview={overviewData} loading={false} />
                        )}

                        {activeTab === 'Courses & Fees' && (
                            <CoursesSection
                                courses={coursesData}
                                loading={loading}
                            />
                        )}

                        {activeTab === 'Hostel' && (
                            <HostelSection hostels={college.hostel || []} />
                        )}

                        {activeTab === 'Photos' && (
                            <PhotosSection
                                photos={photosData}
                                loading={false}
                                onPhotoClick={(index) => console.log('Photo clicked:', index)}
                            />
                        )}

                        {activeTab === 'Videos' && (
                            <VideosSection videos={videosData} loading={false} />
                        )}

                        {activeTab === 'Reviews' && (
                            <ReviewsSection
                                reviews={reviews}
                                onSubmitReview={handleSubmitReview}
                            />
                        )}

                        {activeTab === 'FAQ' && (
                            <FAQSection faqs={faqData} loading={false} />
                        )}
                    </div>

                    {/* Right Column - Sidebar */}
                    <div className="space-y-3 sm:space-y-4 lg:space-y-6 mt-4 lg:mt-0">
                        <ContactSidebar
                            onVisitSchedule={() => setShowVisitScheduleModal(true)}
                            onEnquire={() => setShowEnquiryModal(true)}
                            onWhatsApp={() => window.open('https://wa.me/', '_blank')}
                            phone="1800-123-4567"
                            college={college}
                        />

                        <GallerySidebar
                            images={galleryImages}
                            onImageClick={(index) => console.log('Gallery image clicked:', index)}
                        />

                        <FacilitiesSidebar facilities={facilitiesData} loading={false} />

                        <QuickFactsSidebar college={college} />
                    </div>
                </div>
            </div>

            {/* Modals */}
            {showEnquiryModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg p-6 max-w-md w-full">
                        <h3 className="text-xl font-bold mb-4">Send Enquiry</h3>
                        <form className="space-y-4">
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="w-full border rounded p-2"
                            />
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="w-full border rounded p-2"
                            />
                            <input
                                type="tel"
                                placeholder="Your Phone"
                                className="w-full border rounded p-2"
                            />
                            <textarea
                                placeholder="Your Message"
                                className="w-full border rounded p-2 min-h-[100px]"
                            />
                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowEnquiryModal(false)}
                                    className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                                >
                                    Submit
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {showApplyModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg p-6 max-w-md w-full">
                        <h3 className="text-xl font-bold mb-4">Apply for {selectedCourse}</h3>
                        <form className="space-y-4">
                            <input
                                type="text"
                                placeholder="Student Name"
                                className="w-full border rounded p-2"
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                className="w-full border rounded p-2"
                            />
                            <input
                                type="tel"
                                placeholder="Contact Number"
                                className="w-full border rounded p-2"
                            />
                            <select className="w-full border rounded p-2">
                                <option value="">Select Qualification</option>
                                <option value="10th">10th</option>
                                <option value="12th">12th</option>
                                <option value="Graduation">Graduation</option>
                            </select>
                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowApplyModal(false)}
                                    className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                                >
                                    Submit Application
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CollegeDetails;
