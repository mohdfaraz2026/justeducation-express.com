const mongoose = require('mongoose');
require('dotenv').config();
const FilterConfig = require('../models/FilterConfig');
const FilterOption = require('../models/FilterOption');

const filterData = {
    // Course Level
    courseLevel: {
        config: {
            filterId: 'courseLevel',
            name: 'Course Level',
            displayName: 'Course Level',
            type: 'checkbox',
            collegeField: 'courseLevel',
            order: 28,
            isActive: true,
            showSearch: false,
            queryOperator: '$in'
        },
        options: [
            'Certificate',
            'Diploma',
            'Undergraduate (UG)',
            'Postgraduate (PG)',
            'Integrated (UG + PG)',
            'Doctorate (PhD)',
            'Post Doctoral'
        ]
    },

    // Specialisation
    specialisation: {
        config: {
            filterId: 'specialisation',
            name: 'Specialisation',
            displayName: 'Specialisation',
            type: 'checkbox',
            collegeField: 'specialisations',
            order: 29,
            isActive: true,
            showSearch: true, // Enable search due to many options
            queryOperator: '$in'
        },
        options: [
            // Engineering
            'Computer Science Engineering',
            'Artificial Intelligence',
            'Data Science',
            'Cyber Security',
            'Mechanical Engineering',
            'Civil Engineering',
            'Electrical Engineering',
            'Electronics & Communication',
            // Management
            'Finance',
            'Sales & Marketing',
            'Human Resources',
            'Business Analytics',
            'International Business',
            'Operations Management',
            'Digital Marketing',
            // Medical
            'General Medicine',
            'Surgery',
            'Pediatrics',
            'Orthopedics',
            // IT & Tech
            'Data Analytics',
            'Cloud Computing',
            'Software Development'
        ]
    }
};

const seedFilters = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');

        let totalFilters = 0;
        let totalOptions = 0;

        for (const [key, data] of Object.entries(filterData)) {
            // Delete existing filter and its options
            await FilterConfig.deleteOne({ filterId: data.config.filterId });
            await FilterOption.deleteMany({ filterId: data.config.filterId });

            // Create filter configuration
            await FilterConfig.create(data.config);
            console.log(`✅ Created filter: ${data.config.displayName}`);
            totalFilters++;

            // Create filter options
            const options = data.options.map((optionValue, index) => ({
                filterId: data.config.filterId,
                value: optionValue,
                label: optionValue,
                order: index,
                isActive: true
            }));

            await FilterOption.insertMany(options);
            console.log(`   └─ Added ${options.length} options`);
            totalOptions += options.length;
        }

        console.log('\n🎉 Filters seeded successfully!');
        console.log('\nSummary:');
        console.log(`✅ Filters created: ${totalFilters}`);
        console.log(`✅ Total options: ${totalOptions}`);
        console.log('\nFilters added:');
        console.log('- Course Level (7 options, checkbox)');
        console.log('- Specialisation (23 options, checkbox with search)');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding filters:', error);
        process.exit(1);
    }
};

seedFilters();
