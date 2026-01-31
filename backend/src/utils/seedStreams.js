require('dotenv').config();
const connectDB = require('../config/database');
const Stream = require('../models/Stream');

// All 20 education streams with actual data
const streams = [
    {
        id: 'engineering',
        name: 'Engineering',
        totalColleges: 357,
        description: 'Explore engineering colleges offering B.Tech, M.Tech in various specializations like Computer Science, Mechanical, Civil, Electrical, and more.',
        color: 'from-blue-600 to-cyan-600',
        image: 'https://cdn-icons-png.freepik.com/256/11532/11532633.png?semt=ais_hybrid'
    },
    {
        id: 'management',
        name: 'Management',
        totalColleges: 381,
        description: 'Find top MBA and PGDM programs from premier B-schools across India with specializations in Finance, Marketing, HR, and Operations.',
        color: 'from-purple-600 to-pink-600',
        image: 'https://img.freepik.com/free-vector/work-chat-concept-illustration_114360-1229.jpg?semt=ais_hybrid&w=740'
    },
    {
        id: 'medical',
        name: 'Medical',
        totalColleges: 95,
        description: 'Discover medical colleges for MBBS, BDS, and other healthcare programs from AIIMS, government, and private institutions.',
        color: 'from-red-600 to-pink-600',
        image: 'https://static.vecteezy.com/system/resources/thumbnails/021/193/230/small_2x/document-medical-icon-medical-assets-3d-rendering-png.png'
    },
    {
        id: 'science',
        name: 'Science',
        totalColleges: 316,
        description: 'Explore B.Sc, M.Sc programs in Physics, Chemistry, Mathematics, Biology, and interdisciplinary sciences.',
        color: 'from-teal-600 to-cyan-600',
        image: 'https://cdn-icons-png.flaticon.com/512/12236/12236788.png'
    },
    {
        id: 'law',
        name: 'Law',
        totalColleges: 61,
        description: 'Find law colleges offering LLB, BA LLB, BBA LLB from National Law Universities and top law schools.',
        color: 'from-slate-700 to-gray-700',
        image: 'https://static.vecteezy.com/system/resources/previews/002/363/154/non_2x/law-icon-free-vector.jpg'
    },
    {
        id: 'pharmacy',
        name: 'Pharmacy',
        totalColleges: 76,
        description: 'Discover pharmacy colleges for B.Pharm, M.Pharm, and Pharm.D programs across India.',
        color: 'from-green-600 to-emerald-600',
        image: 'https://thumbs.dreamstime.com/b/medicines-paper-bag-pharmacy-online-sales-concept-delivery-buying-medicines-pharmacy-medicines-paper-bag-pharmacy-online-330409019.jpg'
    },
    {
        id: 'computer-application',
        name: 'Computer Application',
        totalColleges: 201,
        description: 'Find colleges for BCA, MCA, and other computer application programs with latest technology curriculum.',
        color: 'from-indigo-600 to-blue-600',
        image: 'https://img.freepik.com/free-vector/professional-programmer-engineer-writing-code_3446-693.jpg'
    },
    {
        id: 'arts',
        name: 'Arts',
        totalColleges: 110,
        description: 'Explore BA programs in History, Political Science, English, Psychology, Sociology, and liberal arts.',
        color: 'from-orange-600 to-amber-600',
        image: 'https://cdn-icons-png.flaticon.com/512/4807/4807479.png'
    },
    {
        id: 'architecture',
        name: 'Architecture',
        totalColleges: 77,
        description: 'Find architecture colleges for B.Arch, M.Arch programs from top institutions.',
        color: 'from-yellow-600 to-orange-600',
        image: 'https://png.pngtree.com/png-vector/20191031/ourmid/pngtree-architecture-icon-for-your-project-png-image_1922380.jpg'
    },
    {
        id: 'design',
        name: 'Design',
        totalColleges: 36,
        description: 'Discover design colleges for Fashion, Interior, Graphic, and Product Design from NID, NIFT, and more.',
        color: 'from-pink-600 to-rose-600',
        image: 'https://png.pngtree.com/png-vector/20191120/ourmid/pngtree-training-course-online-computer-chat-flat-color-icon-vector-png-image_2007114.jpg'
    },
    {
        id: 'commerce',
        name: 'Commerce',
        totalColleges: 115,
        description: 'Find commerce colleges for B.Com, M.Com, CA, CS programs with excellent placement records.',
        color: 'from-green-600 to-teal-600',
        image: 'https://skydo-assets.s3.ap-south-1.amazonaws.com/large_How_can_the_right_chartered_accountant_help_your_tech_export_business_Th_6211631140.jpg'
    },
    {
        id: 'dental',
        name: 'Dental',
        totalColleges: 9,
        description: 'Explore dental colleges for BDS, MDS programs from top institutions.',
        color: 'from-blue-500 to-cyan-500',
        image: 'https://manyadental.in/images/dental-implants-banner-teeth-img.png'
    },
    {
        id: 'agriculture',
        name: 'Agriculture',
        totalColleges: 7,
        description: 'Find agricultural colleges for B.Sc Agriculture, M.Sc Agriculture, and related programs.',
        color: 'from-lime-600 to-green-600',
        image: 'https://thumbs.dreamstime.com/b/agriculture-logo-vector-drawing-represents-design-95142925.jpg'
    },
    {
        id: 'hotel-management',
        name: 'Hotel Management',
        totalColleges: 82,
        description: 'Discover hotel management colleges for BHM, diploma, and hospitality programs.',
        color: 'from-amber-600 to-orange-600',
        image: 'https://png.pngtree.com/png-vector/20221201/ourmid/pngtree-red-flat-icon-for-hotel-management-services-and-tourism-business-vector-png-image_42968872.jpg'
    },
    {
        id: 'mass-communication',
        name: 'Mass Communication',
        totalColleges: 56,
        description: 'Find mass communication colleges for journalism, media studies, and communication programs.',
        color: 'from-violet-600 to-purple-600',
        image: 'https://st4.depositphotos.com/7877830/25336/v/1600/depositphotos_253368830-stock-illustration-vector-illustration-mass-media-concept.jpg'
    },
    {
        id: 'animation',
        name: 'Animation',
        totalColleges: 43,
        description: 'Explore animation and VFX colleges for creative multimedia programs.',
        color: 'from-fuchsia-600 to-pink-600',
        image: 'https://static.vecteezy.com/system/resources/previews/022/661/383/non_2x/video-editing-icon-with-glyph-style-and-black-color-on-isolated-background-vector.jpg'
    },
    {
        id: 'aviation',
        name: 'Aviation',
        totalColleges: 29,
        description: 'Find aviation colleges for pilot training, aircraft maintenance, and aviation management.',
        color: 'from-sky-600 to-blue-600',
        image: 'https://c8.alamy.com/comp/2GP2X4M/aviation-academy-vector-illustration-design-2GP2X4M.jpg'
    },
    {
        id: 'fashion-design',
        name: 'Fashion Design',
        totalColleges: 64,
        description: 'Discover fashion design colleges from NIFT and other premier institutes.',
        color: 'from-rose-600 to-pink-600',
        image: 'https://img.freepik.com/free-vector/hand-drawn-clothing-store-logo-design_23-2149577874.jpg'
    },
    {
        id: 'nursing',
        name: 'Nursing',
        totalColleges: 72,
        description: 'Find nursing colleges for B.Sc Nursing, GNM, and post-basic nursing programs.',
        color: 'from-red-500 to-pink-500',
        image: 'https://static.vecteezy.com/system/resources/previews/045/717/770/non_2x/illustration-of-medical-nurse-logo-icon-free-vector.jpg'
    },
    {
        id: 'iti',
        name: 'ITI',
        totalColleges: 118,
        description: 'Explore ITI colleges for technical and vocational training programs.',
        color: 'from-gray-600 to-slate-600',
        image: 'https://i.pinimg.com/474x/5a/b0/c3/5ab0c34890c7e81212112e0018859672.jpg'
    }
];

const seedStreams = async () => {
    try {
        await connectDB();

        console.log('🗑️  Clearing existing streams...');
        await Stream.deleteMany();

        console.log('📝 Inserting streams...');
        await Stream.insertMany(streams);

        console.log(`✅ Successfully seeded ${streams.length} streams!`);
        console.log('\n📊 Streams added:');
        streams.forEach((stream, index) => {
            console.log(`   ${index + 1}. ${stream.name} (${stream.totalColleges} colleges)`);
        });

        console.log('\n🎉 Database is ready!');
        console.log('💡 You can now view these streams on: http://localhost:5173');
        console.log('🔧 Or manage them via admin panel: http://localhost:5173/admin/login');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding streams:', error);
        process.exit(1);
    }
};

seedStreams();
