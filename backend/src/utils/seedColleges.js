require('dotenv').config();
const connectDB = require('../config/database');
const College = require('../models/College');

// Sample engineering colleges data
const engineeringColleges = [
    {
        name: "Indian Institute of Technology Delhi",
        location: { city: "Delhi", state: "Delhi" },
        stream: "engineering",
        ownership: "Government",
        rating: 4.8,
        coursesOffered: 25,
        specializations: [
            "Computer Science & Engineering",
            "Electrical Engineering",
            "Mechanical Engineering",
            "Civil Engineering",
            "Chemical Engineering"
        ],
        examsAccepted: ["JEE Advanced", "GATE"],
        fees: { min: 200000, max: 250000 },
        placements: { medianSalary: 1800000, rating: 4.9 },
        logo: "https://upload.wikimedia.org/wikipedia/en/f/fd/Indian_Institute_of_Technology_Delhi_Logo.svg",
        isActive: true
    },
    {
        name: "Indian Institute of Technology Bombay",
        location: { city: "Mumbai", state: "Maharashtra" },
        stream: "engineering",
        ownership: "Government",
        rating: 4.9,
        coursesOffered: 28,
        specializations: [
            "Computer Science & Engineering",
            "Electrical Engineering",
            "Mechanical Engineering",
            "Aerospace Engineering",
            "Metallurgical Engineering"
        ],
        examsAccepted: ["JEE Advanced", "GATE"],
        fees: { min: 210000, max: 260000 },
        placements: { medianSalary: 2000000, rating: 5.0 },
        logo: "https://upload.wikimedia.org/wikipedia/en/1/1d/Indian_Institute_of_Technology_Bombay_Logo.svg",
        isActive: true
    },
    {
        name: "Birla Institute of Technology and Science Pilani",
        location: { city: "Pilani", state: "Rajasthan" },
        stream: "engineering",
        ownership: "Private",
        rating: 4.6,
        coursesOffered: 22,
        specializations: [
            "Computer Science & Engineering",
            "Electronics & Communication Engineering",
            "Mechanical Engineering",
            "Chemical Engineering",
            "Civil Engineering"
        ],
        examsAccepted: ["BITSAT", "JEE Main"],
        fees: { min: 400000, max: 450000 },
        placements: { medianSalary: 1500000, rating: 4.7 },
        logo: "https://upload.wikimedia.org/wikipedia/en/d/d3/BITS_Pilani-Logo.svg",
        isActive: true
    },
    {
        name: "National Institute of Technology Trichy",
        location: { city: "Tiruchirappalli", state: "Tamil Nadu" },
        stream: "engineering",
        ownership: "Government",
        rating: 4.5,
        coursesOffered: 20,
        specializations: [
            "Computer Science & Engineering",
            "Electronics & Communication Engineering",
            "Mechanical Engineering",
            "Civil Engineering",
            "Electrical Engineering"
        ],
        examsAccepted: ["JEE Main", "GATE"],
        fees: { min: 150000, max: 180000 },
        placements: { medianSalary: 1200000, rating: 4.6 },
        logo: "https://upload.wikimedia.org/wikipedia/en/e/ec/NIT_Trichy_Logo.png",
        isActive: true
    },
    {
        name: "Delhi Technological University",
        location: { city: "Delhi", state: "Delhi" },
        stream: "engineering",
        ownership: "Government",
        rating: 4.3,
        coursesOffered: 18,
        specializations: [
            "Computer Science & Engineering",
            "Information Technology",
            "Electronics & Communication Engineering",
            "Mechanical Engineering",
            "Software Engineering"
        ],
        examsAccepted: ["JEE Main", "JAC Delhi"],
        fees: { min: 120000, max: 150000 },
        placements: { medianSalary: 1000000, rating: 4.4 },
        logo: "https://upload.wikimedia.org/wikipedia/en/e/e8/Delhi_Technological_University_logo.png",
        isActive: true
    },
    {
        name: "Vellore Institute of Technology",
        location: { city: "Vellore", state: "Tamil Nadu" },
        stream: "engineering",
        ownership: "Private",
        rating: 4.4,
        coursesOffered: 30,
        specializations: [
            "Computer Science & Engineering",
            "Information Technology",
            "Electronics & Communication Engineering",
            "Mechanical Engineering",
            "Artificial Intelligence & Machine Learning",
            "Cyber Security"
        ],
        examsAccepted: ["VITEEE", "JEE Main"],
        fees: { min: 180000, max: 350000 },
        placements: { medianSalary: 800000, rating: 4.3 },
        logo: "https://upload.wikimedia.org/wikipedia/en/c/c5/Vellore_Institute_of_Technology_seal_2017.svg",
        isActive: true
    },
    {
        name: "Manipal Institute of Technology",
        location: { city: "Manipal", state: "Karnataka" },
        stream: "engineering",
        ownership: "Private",
        rating: 4.2,
        coursesOffered: 24,
        specializations: [
            "Computer Science & Engineering",
            "Information Technology",
            "Electronics & Communication Engineering",
            "Mechanical Engineering",
            "Biotechnology Engineering"
        ],
        examsAccepted: ["MET", "JEE Main"],
        fees: { min: 300000, max: 380000 },
        placements: { medianSalary: 700000, rating: 4.2 },
        logo: "https://upload.wikimedia.org/wikipedia/en/e/ef/Manipal_Academy_of_Higher_Education_logo.png",
        isActive: true
    },
    {
        name: "SRM Institute of Science and Technology",
        location: { city: "Chennai", state: "Tamil Nadu" },
        stream: "engineering",
        ownership: "Private",
        rating: 4.1,
        coursesOffered: 26,
        specializations: [
            "Computer Science & Engineering",
            "Information Technology",
            "Electronics & Communication Engineering",
            "Mechanical Engineering",
            "Civil Engineering",
            "Artificial Intelligence & Machine Learning"
        ],
        examsAccepted: ["SRMJEEE", "JEE Main"],
        fees: { min: 250000, max: 320000 },
        placements: { medianSalary: 650000, rating: 4.0 },
        logo: "https://upload.wikimedia.org/wikipedia/en/1/1f/SRM_Institute_of_Science_and_Technology_logo.png",
        isActive: true
    },
    {
        name: "Jadavpur University",
        location: { city: "Kolkata", state: "West Bengal" },
        stream: "engineering",
        ownership: "Government",
        rating: 4.4,
        coursesOffered: 16,
        specializations: [
            "Computer Science & Engineering",
            "Electronics & Telecommunication Engineering",
            "Mechanical Engineering",
            "Civil Engineering",
            "Electrical Engineering"
        ],
        examsAccepted: ["JEE Main", "WBJEE"],
        fees: { min: 50000, max: 80000 },
        placements: { medianSalary: 900000, rating: 4.5 },
        logo: "https://upload.wikimedia.org/wikipedia/en/1/1c/Jadavpur_University_Logo.svg",
        isActive: true
    },
    {
        name: "Anna University",
        location: { city: "Chennai", state: "Tamil Nadu" },
        stream: "engineering",
        ownership: "Government",
        rating: 4.0,
        coursesOffered: 22,
        specializations: [
            "Computer Science & Engineering",
            "Electronics & Communication Engineering",
            "Mechanical Engineering",
            "Civil Engineering",
            "Electrical Engineering",
            "Information Technology"
        ],
        examsAccepted: ["TNEA", "GATE"],
        fees: { min: 40000, max: 70000 },
        placements: { medianSalary: 600000, rating: 4.1 },
        logo: "https://upload.wikimedia.org/wikipedia/en/f/fd/Anna_University_Logo.svg",
        isActive: true
    },
    {
        name: "Amity University Noida",
        location: { city: "Noida", state: "Uttar Pradesh" },
        stream: "engineering",
        ownership: "Private",
        rating: 3.9,
        coursesOffered: 28,
        specializations: [
            "Computer Science & Engineering",
            "Information Technology",
            "Electronics & Communication Engineering",
            "Mechanical Engineering",
            "Biotechnology Engineering",
            "Artificial Intelligence & Machine Learning"
        ],
        examsAccepted: ["Amity JEE", "JEE Main"],
        fees: { min: 280000, max: 350000 },
        placements: { medianSalary: 550000, rating: 3.8 },
        logo: "https://upload.wikimedia.org/wikipedia/en/1/1c/Amity_University_logo.png",
        isActive: true
    },
    {
        name: "Lovely Professional University",
        location: { city: "Phagwara", state: "Punjab" },
        stream: "engineering",
        ownership: "Private",
        rating: 3.8,
        coursesOffered: 32,
        specializations: [
            "Computer Science & Engineering",
            "Information Technology",
            "Electronics & Communication Engineering",
            "Mechanical Engineering",
            "Civil Engineering",
            "Artificial Intelligence & Machine Learning",
            "Cyber Security"
        ],
        examsAccepted: ["LPUNEST", "JEE Main"],
        fees: { min: 150000, max: 250000 },
        placements: { medianSalary: 500000, rating: 3.7 },
        logo: "https://upload.wikimedia.org/wikipedia/en/1/14/Lovely_Professional_University_logo.png",
        isActive: true
    }
];

const seedColleges = async () => {
    try {
        await connectDB();

        console.log('🗑️  Clearing existing colleges...');
        await College.deleteMany();

        console.log('📝 Inserting engineering colleges...');
        await College.insertMany(engineeringColleges);

        console.log(`✅ Successfully seeded ${engineeringColleges.length} engineering colleges!`);
        console.log('\n📊 Colleges added:');
        engineeringColleges.forEach((college, index) => {
            console.log(`   ${index + 1}. ${college.name} (${college.location.city}, ${college.location.state})`);
        });

        console.log('\n🎉 Database is ready!');
        console.log('💡 You can now view these colleges on: http://localhost:5173/stream/engineering');
        console.log('🔧 Or manage them via admin panel: http://localhost:5173/admin/login');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding colleges:', error);
        process.exit(1);
    }
};

seedColleges();
