/**
 * Comprehensive Database Seeder
 * Seeds all collections with realistic data
 */

const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const State = require('../src/models/State');
const City = require('../src/models/City');
const Stream = require('../src/models/Stream');
const Course = require('../src/models/Course');
const Specialization = require('../src/models/Specialization');
const College = require('../src/models/College');
const CollegeProgram = require('../src/models/CollegeProgram');
const Admin = require('../src/models/Admin');

// Helper function
function toSlug(str) {
    return str
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

// Seed Data
const STATES_DATA = [
    { name: 'Maharashtra', code: 'MH' },
    { name: 'Karnataka', code: 'KA' },
    { name: 'Delhi', code: 'DL' },
    { name: 'Tamil Nadu', code: 'TN' },
    { name: 'Uttar Pradesh', code: 'UP' },
    { name: 'Gujarat', code: 'GJ' },
    { name: 'Rajasthan', code: 'RJ' },
    { name: 'West Bengal', code: 'WB' }
];

const CITIES_DATA = [
    { name: 'Mumbai', state: 'Maharashtra' },
    { name: 'Pune', state: 'Maharashtra' },
    { name: 'Bangalore', state: 'Karnataka' },
    { name: 'Mysore', state: 'Karnataka' },
    { name: 'Delhi', state: 'Delhi' },
    { name: 'Chennai', state: 'Tamil Nadu' },
    { name: 'Coimbatore', state: 'Tamil Nadu' },
    { name: 'Lucknow', state: 'Uttar Pradesh' },
    { name: 'Noida', state: 'Uttar Pradesh' },
    { name: 'Ahmedabad', state: 'Gujarat' },
    { name: 'Jaipur', state: 'Rajasthan' },
    { name: 'Kolkata', state: 'West Bengal' }
];

const STREAMS_DATA = [
    {
        name: 'Engineering',
        slug: 'engineering',
        icon: '⚙️',
        description: 'Technical education in various engineering disciplines',
        color: 'from-blue-600 to-cyan-600'
    },
    {
        name: 'Medical',
        slug: 'medical',
        icon: '🏥',
        description: 'Medical and healthcare education',
        color: 'from-red-600 to-pink-600'
    },
    {
        name: 'Management',
        slug: 'management',
        icon: '💼',
        description: 'Business and management education',
        color: 'from-purple-600 to-indigo-600'
    },
    {
        name: 'Law',
        slug: 'law',
        icon: '⚖️',
        description: 'Legal education and studies',
        color: 'from-yellow-600 to-orange-600'
    },
    {
        name: 'Arts & Sciences',
        slug: 'arts-sciences',
        icon: '🎨',
        description: 'Liberal arts and science programs',
        color: 'from-green-600 to-teal-600'
    }
];

const COURSES_DATA = [
    // Engineering
    { name: 'B.Tech / BE', stream: 'engineering', level: 'undergraduate', duration: { years: 4 } },
    { name: 'M.Tech / ME', stream: 'engineering', level: 'postgraduate', duration: { years: 2 } },
    { name: 'Diploma', stream: 'engineering', level: 'diploma', duration: { years: 3 } },

    // Medical
    { name: 'MBBS', stream: 'medical', level: 'undergraduate', duration: { years: 5, months: 6 } },
    { name: 'BDS', stream: 'medical', level: 'undergraduate', duration: { years: 5 } },
    { name: 'MD', stream: 'medical', level: 'postgraduate', duration: { years: 3 } },

    // Management
    { name: 'MBA', stream: 'management', level: 'postgraduate', duration: { years: 2 } },
    { name: 'BBA', stream: 'management', level: 'undergraduate', duration: { years: 3 } },
    { name: 'PGDM', stream: 'management', level: 'postgraduate', duration: { years: 2 } },

    // Law
    { name: 'LLB', stream: 'law', level: 'undergraduate', duration: { years: 3 } },
    { name: 'BA LLB', stream: 'law', level: 'undergraduate', duration: { years: 5 } },
    { name: 'LLM', stream: 'law', level: 'postgraduate', duration: { years: 1 } },

    // Arts & Sciences
    { name: 'BSc', stream: 'arts-sciences', level: 'undergraduate', duration: { years: 3 } },
    { name: 'BA', stream: 'arts-sciences', level: 'undergraduate', duration: { years: 3 } },
    { name: 'MSc', stream: 'arts-sciences', level: 'postgraduate', duration: { years: 2 } }
];

const SPECIALIZATIONS_DATA = [
    // Engineering specializations
    { name: 'Computer Science Engineering', shortName: 'CSE', course: 'B.Tech / BE' },
    { name: 'Information Technology', shortName: 'IT', course: 'B.Tech / BE' },
    { name: 'Electronics & Communication', shortName: 'ECE', course: 'B.Tech / BE' },
    { name: 'Mechanical Engineering', shortName: 'ME', course: 'B.Tech / BE' },
    { name: 'Civil Engineering', shortName: 'CE', course: 'B.Tech / BE' },
    { name: 'Electrical Engineering', shortName: 'EE', course: 'B.Tech / BE' },

    // Medical specializations
    { name: 'General Medicine', shortName: 'GM', course: 'MD' },
    { name: 'Pediatrics', shortName: 'PED', course: 'MD' },
    { name: 'Surgery', shortName: 'SURG', course: 'MD' },

    // Management specializations
    { name: 'Finance', shortName: 'FIN', course: 'MBA' },
    { name: 'Marketing', shortName: 'MKT', course: 'MBA' },
    { name: 'Human Resources', shortName: 'HR', course: 'MBA' },
    { name: 'Operations', shortName: 'OPS', course: 'MBA' },

    // Law specializations
    { name: 'Corporate Law', shortName: 'CORP', course: 'LLM' },
    { name: 'Criminal Law', shortName: 'CRIM', course: 'LLM' },
    { name: 'Intellectual Property', shortName: 'IP', course: 'LLM' }
];

const COLLEGES_DATA = [
    {
        name: 'Indian Institute of Technology Delhi',
        city: 'Delhi',
        state: 'Delhi',
        stream: 'engineering',
        ownership: 'Government',
        establishmentYear: 1961,
        rating: 4.8,
        description: 'Premier engineering institute with world-class faculty and infrastructure'
    },
    {
        name: 'IIT Bombay',
        city: 'Mumbai',
        state: 'Maharashtra',
        stream: 'engineering',
        ownership: 'Government',
        establishmentYear: 1958,
        rating: 4.9,
        description: 'Leading technical university in India'
    },
    {
        name: 'BITS Pilani',
        city: 'Jaipur',
        state: 'Rajasthan',
        stream: 'engineering',
        ownership: 'Private',
        establishmentYear: 1964,
        rating: 4.6,
        description: 'Renowned private engineering institution'
    },
    {
        name: 'Pune Institute of Technology',
        city: 'Pune',
        state: 'Maharashtra',
        stream: 'engineering',
        ownership: 'Private',
        establishmentYear: 1990,
        rating: 4.2,
        description: 'Quality technical education in Pune'
    },
    {
        name: 'Bangalore Medical College',
        city: 'Bangalore',
        state: 'Karnataka',
        stream: 'medical',
        ownership: 'Government',
        establishmentYear: 1955,
        rating: 4.5,
        description: 'Premier medical college in South India'
    },
    {
        name: 'All India Institute of Medical Sciences',
        city: 'Delhi',
        state: 'Delhi',
        stream: 'medical',
        ownership: 'Government',
        establishmentYear: 1956,
        rating: 4.9,
        description: 'Top medical institution in India'
    },
    {
        name: 'Indian Institute of Management Ahmedabad',
        city: 'Ahmedabad',
        state: 'Gujarat',
        stream: 'management',
        ownership: 'Autonomous',
        establishmentYear: 1961,
        rating: 4.8,
        description: 'Premier management institute'
    },
    {
        name: 'Xavier Labour Relations Institute',
        city: 'Jaipur',
        state: 'Rajasthan',
        stream: 'management',
        ownership: 'Private',
        establishmentYear: 1955,
        rating: 4.4,
        description: 'Leading management school'
    },
    {
        name: 'National Law School of India University',
        city: 'Bangalore',
        state: 'Karnataka',
        stream: 'law',
        ownership: 'Government',
        establishmentYear: 1987,
        rating: 4.7,
        description: 'Top law school in India'
    },
    {
        name: 'Symbiosis Law School',
        city: 'Pune',
        state: 'Maharashtra',
        stream: 'law',
        ownership: 'Private',
        establishmentYear: 1977,
        rating: 4.3,
        description: 'Renowned law institution'
    }
];

async function seedDatabase() {
    try {
        console.log('🌱 Starting database seeding...\n');

        // Connect to database
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB\n');

        // Clear existing data
        console.log('🗑️  Clearing existing data...');
        await Promise.all([
            State.deleteMany({}),
            City.deleteMany({}),
            Stream.deleteMany({}),
            Course.deleteMany({}),
            Specialization.deleteMany({}),
            College.deleteMany({}),
            CollegeProgram.deleteMany({})
        ]);
        console.log('✅ Existing data cleared\n');

        // 1. Seed States
        console.log('📍 Seeding States...');
        const stateMap = {};
        for (const stateData of STATES_DATA) {
            const state = await State.create({
                name: stateData.name,
                slug: toSlug(stateData.name),
                code: stateData.code,
                country: 'India'
            });
            stateMap[stateData.name] = state._id;
            console.log(`  ✓ ${stateData.name}`);
        }
        console.log(`✅ ${STATES_DATA.length} states seeded\n`);

        // 2. Seed Cities
        console.log('🏙️  Seeding Cities...');
        const cityMap = {};
        for (const cityData of CITIES_DATA) {
            const city = await City.create({
                name: cityData.name,
                slug: toSlug(cityData.name),
                stateId: stateMap[cityData.state]
            });
            cityMap[`${cityData.name}|${cityData.state}`] = city._id;
            console.log(`  ✓ ${cityData.name}, ${cityData.state}`);
        }
        console.log(`✅ ${CITIES_DATA.length} cities seeded\n`);

        // 3. Seed Streams
        console.log('🎓 Seeding Streams...');
        const streamMap = {};
        for (const streamData of STREAMS_DATA) {
            const stream = await Stream.create(streamData);
            streamMap[streamData.slug] = stream._id;
            console.log(`  ✓ ${streamData.name}`);
        }
        console.log(`✅ ${STREAMS_DATA.length} streams seeded\n`);

        // 4. Seed Courses
        console.log('📚 Seeding Courses...');
        const courseMap = {};
        for (const courseData of COURSES_DATA) {
            const course = await Course.create({
                name: courseData.name,
                slug: toSlug(courseData.name),
                streamId: streamMap[courseData.stream],
                level: courseData.level,
                duration: courseData.duration
            });
            courseMap[courseData.name] = course._id;
            console.log(`  ✓ ${courseData.name} (${courseData.stream})`);
        }
        console.log(`✅ ${COURSES_DATA.length} courses seeded\n`);

        // 5. Seed Specializations
        console.log('🔬 Seeding Specializations...');
        const specializationMap = {};
        for (const specData of SPECIALIZATIONS_DATA) {
            const courseId = courseMap[specData.course];
            const course = await Course.findById(courseId);

            const spec = await Specialization.create({
                name: specData.name,
                slug: toSlug(specData.name),
                shortName: specData.shortName,
                courseId: courseId,
                streamId: course.streamId
            });

            const key = `${specData.course}|${specData.name}`;
            specializationMap[key] = spec._id;
            console.log(`  ✓ ${specData.name} (${specData.course})`);
        }
        console.log(`✅ ${SPECIALIZATIONS_DATA.length} specializations seeded\n`);

        // 6. Seed Colleges
        console.log('🏛️  Seeding Colleges...');
        const createdColleges = [];
        for (const collegeData of COLLEGES_DATA) {
            const college = await College.create({
                name: collegeData.name,
                slug: toSlug(collegeData.name),
                streamId: streamMap[collegeData.stream],
                cityId: cityMap[`${collegeData.city}|${collegeData.state}`],
                stateId: stateMap[collegeData.state],
                ownership: collegeData.ownership,
                establishmentYear: collegeData.establishmentYear,
                rating: {
                    overall: collegeData.rating,
                    totalReviews: Math.floor(Math.random() * 500) + 100
                },
                description: collegeData.description,
                status: {
                    isActive: true,
                    isFeatured: collegeData.rating >= 4.5,
                    isVerified: true
                }
            });
            createdColleges.push({ college, stream: collegeData.stream });
            console.log(`  ✓ ${collegeData.name}`);
        }
        console.log(`✅ ${COLLEGES_DATA.length} colleges seeded\n`);

        // 7. Seed College Programs
        console.log('🎯 Seeding College Programs...');
        let programCount = 0;

        for (const { college, stream } of createdColleges) {
            // Get courses for this stream
            const streamCourses = COURSES_DATA.filter(c => c.stream === stream);

            for (const courseData of streamCourses.slice(0, 2)) { // Max 2 courses per college
                const courseId = courseMap[courseData.name];

                // Get specializations for this course
                const courseSpecs = SPECIALIZATIONS_DATA
                    .filter(s => s.course === courseData.name)
                    .slice(0, 3); // Max 3 specializations

                const specIds = courseSpecs.map(s => specializationMap[`${courseData.name}|${s.name}`]).filter(Boolean);

                if (courseId) {
                    await CollegeProgram.create({
                        collegeId: college._id,
                        courseId: courseId,
                        specializationIds: specIds,
                        fees: {
                            annual: Math.floor(Math.random() * 300000) + 50000,
                            total: Math.floor(Math.random() * 1200000) + 200000,
                            currency: 'INR'
                        },
                        admission: {
                            totalSeats: Math.floor(Math.random() * 200) + 60,
                            entranceExams: stream === 'engineering' ? ['JEE Main', 'JEE Advanced'] :
                                stream === 'medical' ? ['NEET'] :
                                    stream === 'management' ? ['CAT', 'XAT'] : []
                        },
                        isActive: true
                    });
                    programCount++;
                }
            }
        }
        console.log(`✅ ${programCount} programs seeded\n`);

        // 8. Seed Admin User
        console.log('👤 Seeding Admin User...');
        await Admin.create({
            username: 'admin',
            email: 'admin@justeducation.com',
            password: 'admin123',
            role: 'super-admin'
        });
        console.log('  ✓ Admin user created (username: admin, password: admin123)\n');

        console.log('✅ Database seeding completed successfully!\n');
        console.log('📊 Summary:');
        console.log(`   States: ${STATES_DATA.length}`);
        console.log(`   Cities: ${CITIES_DATA.length}`);
        console.log(`   Streams: ${STREAMS_DATA.length}`);
        console.log(`   Courses: ${COURSES_DATA.length}`);
        console.log(`   Specializations: ${SPECIALIZATIONS_DATA.length}`);
        console.log(`   Colleges: ${COLLEGES_DATA.length}`);
        console.log(`   Programs: ${programCount}`);
        console.log(`   Admin Users: 1`);

        await mongoose.disconnect();
        console.log('\n👋 Disconnected from MongoDB');

    } catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    }
}

// Run seeder
if (require.main === module) {
    seedDatabase();
}

module.exports = seedDatabase;
