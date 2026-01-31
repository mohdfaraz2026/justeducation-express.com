const mongoose = require('mongoose');
const Stream = require('../models/Stream');
require('dotenv').config();

const streamsWithSubStreams = [
    {
        id: 'engineering',
        name: 'Engineering',
        totalColleges: 0,
        description: 'Explore engineering colleges offering B.Tech, M.Tech in various specializations like Computer Science, Mechanical, Civil, Electrical, and more.',
        color: 'from-blue-600 to-cyan-600',
        image: 'https://cdn-icons-png.freepik.com/256/11532/11532633.png?semt=ais_hybrid',
        icon: '⚙️',
        subStreams: [
            { name: 'BE/B.Tech', code: 'BTECH', duration: '4 Years', description: 'Bachelor of Engineering/Technology' },
            { name: 'Diploma in Engineering', code: 'DIPLOMA', duration: '3 Years', description: 'Diploma in Engineering' },
            { name: 'ME/M.Tech', code: 'MTECH', duration: '2 Years', description: 'Master of Engineering/Technology' }
        ]
    },
    {
        id: 'management',
        name: 'Management',
        totalColleges: 0,
        description: 'Find top MBA and PGDM programs from premier B-schools across India with specializations in Finance, Marketing, HR, and Operations.',
        color: 'from-purple-600 to-pink-600',
        image: 'https://img.freepik.com/free-vector/work-chat-concept-illustration_114360-1229.jpg?semt=ais_hybrid&w=740',
        icon: '💼',
        subStreams: [
            { name: 'MBA/PGDM', code: 'MBA', duration: '2 Years', description: 'Master of Business Administration' },
            { name: 'BBA/BMS', code: 'BBA', duration: '3 Years', description: 'Bachelor of Business Administration' },
            { name: 'Executive MBA', code: 'EMBA', duration: '1-2 Years', description: 'Executive MBA for working professionals' }
        ]
    },
    {
        id: 'medical',
        name: 'Medical',
        totalColleges: 0,
        description: 'Discover medical colleges for MBBS, BDS, and other healthcare programs from AIIMS, government, and private institutions.',
        color: 'from-red-600 to-pink-600',
        image: 'https://static.vecteezy.com/system/resources/thumbnails/021/193/230/small_2x/document-medical-icon-medical-assets-3d-rendering-png.png',
        icon: '🏥',
        subStreams: [
            { name: 'MBBS', code: 'MBBS', duration: '5.5 Years', description: 'Bachelor of Medicine and Bachelor of Surgery' },
            { name: 'PG Medical', code: 'MD', duration: '3 Years', description: 'Post Graduate Medical Courses' }
        ]
    },
    {
        id: 'commerce',
        name: 'Commerce',
        totalColleges: 0,
        description: 'Find commerce colleges for B.Com, M.Com, CA, CS programs with excellent placement records.',
        color: 'from-green-600 to-teal-600',
        image: 'https://skydo-assets.s3.ap-south-1.amazonaws.com/large_How_can_the_right_chartered_accountant_help_your_tech_export_business_Th_6211631140.jpg',
        icon: '💰',
        subStreams: [
            { name: 'B.Com', code: 'BCOM', duration: '3 Years', description: 'Bachelor of Commerce' },
            { name: 'M.Com', code: 'MCOM', duration: '2 Years', description: 'Master of Commerce' }
        ]
    },
    {
        id: 'arts',
        name: 'Arts',
        totalColleges: 0,
        description: 'Explore BA programs in History, Political Science, English, Psychology, Sociology, and liberal arts.',
        color: 'from-orange-600 to-amber-600',
        image: 'https://cdn-icons-png.flaticon.com/512/4807/4807479.png',
        icon: '🎨',
        subStreams: [
            { name: 'BA', code: 'BA', duration: '3 Years', description: 'Bachelor of Arts' },
            { name: 'MA', code: 'MA', duration: '2 Years', description: 'Master of Arts' },
            { name: 'BFA', code: 'BFA', duration: '4 Years', description: 'Bachelor of Fine Arts' },
            { name: 'BSW', code: 'BSW', duration: '3 Years', description: 'Bachelor of Social Work' }
        ]
    },
    {
        id: 'design',
        name: 'Design',
        totalColleges: 0,
        description: 'Discover design colleges for Fashion, Interior, Graphic, and Product Design from NID, NIFT, and more.',
        color: 'from-pink-600 to-rose-600',
        image: 'https://png.pngtree.com/png-vector/20191120/ourmid/pngtree-training-course-online-computer-chat-flat-color-icon-vector-png-image_2007114.jpg',
        icon: '✏️',
        subStreams: [
            { name: 'B.Des', code: 'BDES', duration: '4 Years', description: 'Bachelor of Design' },
            { name: 'M.Des', code: 'MDES', duration: '2 Years', description: 'Master of Design' }
        ]
    },
    {
        id: 'science',
        name: 'Science',
        totalColleges: 0,
        description: 'Explore B.Sc, M.Sc programs in Physics, Chemistry, Mathematics, Biology, and interdisciplinary sciences.',
        color: 'from-teal-600 to-cyan-600',
        image: 'https://cdn-icons-png.flaticon.com/512/12236/12236788.png',
        icon: '🔬',
        subStreams: [
            { name: 'B.Sc', code: 'BSC', duration: '3 Years', description: 'Bachelor of Science' },
            { name: 'M.Sc', code: 'MSC', duration: '2 Years', description: 'Master of Science' }
        ]
    },
    {
        id: 'pharmacy',
        name: 'Pharmacy',
        totalColleges: 0,
        description: 'Discover pharmacy colleges for B.Pharm, M.Pharm, and Pharm.D programs across India.',
        color: 'from-green-600 to-emerald-600',
        image: 'https://thumbs.dreamstime.com/b/medicines-paper-bag-pharmacy-online-sales-concept-delivery-buying-medicines-pharmacy-medicines-paper-bag-pharmacy-online-330409019.jpg',
        icon: '💊',
        subStreams: [
            { name: 'B.Pharm', code: 'BPHARM', duration: '4 Years', description: 'Bachelor of Pharmacy' },
            { name: 'M.Pharm', code: 'MPHARM', duration: '2 Years', description: 'Master of Pharmacy' }
        ]
    },
    {
        id: 'paramedical',
        name: 'Paramedical',
        totalColleges: 0,
        description: 'Find paramedical colleges for nursing and allied health sciences.',
        color: 'from-red-500 to-pink-500',
        image: 'https://static.vecteezy.com/system/resources/previews/045/717/770/non_2x/illustration-of-medical-nurse-logo-icon-free-vector.jpg',
        icon: '👨‍⚕️',
        subStreams: [
            { name: 'B.Sc (Nursing)', code: 'BSCNURSING', duration: '4 Years', description: 'Bachelor of Science in Nursing' },
            { name: 'M.Sc (Nursing)', code: 'MSCNURSING', duration: '2 Years', description: 'Master of Science in Nursing' }
        ]
    },
    {
        id: 'computer-application',
        name: 'Computer Application',
        totalColleges: 0,
        description: 'Find colleges for BCA, MCA, and other computer application programs with latest technology curriculum.',
        color: 'from-indigo-600 to-blue-600',
        image: 'https://img.freepik.com/free-vector/professional-programmer-engineer-writing-code_3446-693.jpg',
        icon: '💻',
        subStreams: [
            { name: 'BCA', code: 'BCA', duration: '3 Years', description: 'Bachelor of Computer Applications' },
            { name: 'MCA', code: 'MCA', duration: '2 Years', description: 'Master of Computer Applications' }
        ]
    },
    {
        id: 'education',
        name: 'Education',
        totalColleges: 0,
        description: 'Explore education colleges for B.Ed, M.Ed, and physical education programs.',
        color: 'from-yellow-600 to-orange-600',
        image: 'https://cdn-icons-png.flaticon.com/512/3976/3976625.png',
        icon: '📚',
        subStreams: [
            { name: 'B.Ed', code: 'BED', duration: '2 Years', description: 'Bachelor of Education' },
            { name: 'M.Ed', code: 'MED', duration: '2 Years', description: 'Master of Education' },
            { name: 'B.P.Ed', code: 'BPED', duration: '3 Years', description: 'Bachelor of Physical Education' }
        ]
    },
    {
        id: 'agriculture',
        name: 'Agriculture',
        totalColleges: 0,
        description: 'Find agricultural colleges for B.Sc Agriculture, M.Sc Agriculture, and related programs.',
        color: 'from-lime-600 to-green-600',
        image: 'https://thumbs.dreamstime.com/b/agriculture-logo-vector-drawing-represents-design-95142925.jpg',
        icon: '🌾',
        subStreams: [
            { name: 'B.Sc (Agriculture)', code: 'BSCAGRI', duration: '4 Years', description: 'Bachelor of Science in Agriculture' },
            { name: 'M.Sc (Agriculture)', code: 'MSCAGRI', duration: '2 Years', description: 'Master of Science in Agriculture' }
        ]
    },
    {
        id: 'animation',
        name: 'Animation',
        totalColleges: 0,
        description: 'Explore animation and VFX colleges for creative multimedia programs.',
        color: 'from-fuchsia-600 to-pink-600',
        image: 'https://static.vecteezy.com/system/resources/previews/022/661/383/non_2x/video-editing-icon-with-glyph-style-and-black-color-on-isolated-background-vector.jpg',
        icon: '🎬',
        subStreams: [
            { name: 'Bachelor of Animation', code: 'BANIM', duration: '3 Years', description: 'Bachelor degree in Animation' },
            { name: 'Diploma in Animation', code: 'DIPANIM', duration: '1 Year', description: 'Diploma in Animation' },
            { name: 'Certificate in Animation', code: 'CERTANIM', duration: '6 Months', description: 'Certificate course in Animation' }
        ]
    },
    {
        id: 'architecture',
        name: 'Architecture',
        totalColleges: 0,
        description: 'Find architecture colleges for B.Arch, M.Arch programs from top institutions.',
        color: 'from-yellow-600 to-orange-600',
        image: 'https://png.pngtree.com/png-vector/20191031/ourmid/pngtree-architecture-icon-for-your-project-png-image_1922380.jpg',
        icon: '🏛️',
        subStreams: [
            { name: 'B.Arch', code: 'BARCH', duration: '5 Years', description: 'Bachelor of Architecture' },
            { name: 'M.Arch', code: 'MARCH', duration: '2 Years', description: 'Master of Architecture' }
        ]
    },
    {
        id: 'hotel-management',
        name: 'Hotel Management',
        totalColleges: 0,
        description: 'Discover hotel management colleges for BHM, diploma, and hospitality programs.',
        color: 'from-amber-600 to-orange-600',
        image: 'https://png.pngtree.com/png-vector/20221201/ourmid/pngtree-red-flat-icon-for-hotel-management-services-and-tourism-business-vector-png-image_42968872.jpg',
        icon: '🏨',
        subStreams: [
            { name: 'BHM', code: 'BHM', duration: '4 Years', description: 'Bachelor of Hotel Management' }
        ]
    },
    {
        id: 'law',
        name: 'Law',
        totalColleges: 0,
        description: 'Find law colleges offering LLB, BA LLB, BBA LLB from National Law Universities and top law schools.',
        color: 'from-slate-700 to-gray-700',
        image: 'https://static.vecteezy.com/system/resources/previews/002/363/154/non_2x/law-icon-free-vector.jpg',
        icon: '⚖️',
        subStreams: [
            { name: 'LLB', code: 'LLB', duration: '3 Years', description: 'Bachelor of Laws' },
            { name: 'LLM', code: 'LLM', duration: '2 Years', description: 'Master of Laws' }
        ]
    },
    {
        id: 'dental',
        name: 'Dental',
        totalColleges: 0,
        description: 'Explore dental colleges for BDS, MDS programs from top institutions.',
        color: 'from-blue-500 to-cyan-500',
        image: 'https://manyadental.in/images/dental-implants-banner-teeth-img.png',
        icon: '🦷',
        subStreams: [
            { name: 'BDS', code: 'BDS', duration: '5 Years', description: 'Bachelor of Dental Surgery' },
            { name: 'MDS', code: 'MDS', duration: '3 Years', description: 'Master of Dental Surgery' }
        ]
    },
    {
        id: 'veterinary-sciences',
        name: 'Veterinary Sciences',
        totalColleges: 0,
        description: 'Find veterinary science colleges and programs.',
        color: 'from-green-500 to-emerald-500',
        image: 'https://cdn-icons-png.flaticon.com/512/2138/2138440.png',
        icon: '🐾',
        subStreams: [
            { name: 'Veterinary Sciences', code: 'BVSC', duration: '5 Years', description: 'Bachelor of Veterinary Science' }
        ]
    },
    {
        id: 'mass-communication',
        name: 'Mass Communication',
        totalColleges: 0,
        description: 'Find mass communication colleges for journalism, media studies, and communication programs.',
        color: 'from-violet-600 to-purple-600',
        image: 'https://st4.depositphotos.com/7877830/25336/v/1600/depositphotos_253368830-stock-illustration-vector-illustration-mass-media-concept.jpg',
        icon: '📡',
        subStreams: [
            { name: 'BMM', code: 'BMM', duration: '3 Years', description: 'Bachelor of Mass Media' },
            { name: 'MMC', code: 'MMC', duration: '2 Years', description: 'Master of Mass Communication' }
        ]
    },
    {
        id: 'aviation',
        name: 'Aviation',
        totalColleges: 0,
        description: 'Find aviation colleges for pilot training, aircraft maintenance, and aviation management.',
        color: 'from-sky-600 to-blue-600',
        image: 'https://c8.alamy.com/comp/2GP2X4M/aviation-academy-vector-illustration-design-2GP2X4M.jpg',
        icon: '✈️',
        subStreams: [
            { name: 'Bachelor in Aviation', code: 'BAVIATION', duration: '3 Years', description: 'Bachelor degree in Aviation' }
        ]
    },
    {
        id: 'vocational-courses',
        name: 'Vocational Courses',
        totalColleges: 0,
        description: 'Explore vocational and skill-based training programs.',
        color: 'from-gray-600 to-slate-600',
        image: 'https://i.pinimg.com/474x/5a/b0/c3/5ab0c34890c7e81212112e0018859672.jpg',
        icon: '🔧',
        subStreams: [
            { name: 'Vocational Courses', code: 'VOC', duration: 'Varies', description: 'Various vocational and skill-based courses' }
        ]
    }
];

const seedStreamsWithSubStreams = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Delete existing streams
        await Stream.deleteMany({});
        console.log('Deleted existing streams');

        // Insert new streams with sub-streams
        await Stream.insertMany(streamsWithSubStreams);
        console.log(`✅ Successfully seeded ${streamsWithSubStreams.length} streams with sub-streams`);

        await mongoose.connection.close();
        console.log('Database connection closed');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding streams:', error);
        process.exit(1);
    }
};

seedStreamsWithSubStreams();
