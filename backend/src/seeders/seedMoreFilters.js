const mongoose = require('mongoose');
require('dotenv').config();
const FilterConfig = require('../models/FilterConfig');
const FilterOption = require('../models/FilterOption');

const moreFiltersData = {
    // Mode of Study
    modeOfStudy: {
        config: {
            filterId: 'modeOfStudy',
            name: 'Mode of Study',
            displayName: 'Mode of Study',
            type: 'checkbox',
            collegeField: 'modeOfStudy',
            order: 20,
            isActive: true,
            showSearch: false,
            queryOperator: '$in'
        },
        options: ['Full Time', 'Part Time', 'Distance', 'Online', 'Virtual Classroom']
    },

    // Program Type
    programType: {
        config: {
            filterId: 'programType',
            name: 'Program Type',
            displayName: 'Program Type',
            type: 'checkbox',
            collegeField: 'programType',
            order: 21,
            isActive: true,
            showSearch: false,
            queryOperator: '$in'
        },
        options: ['Regular', 'Executive', 'Evening', 'Weekend', 'Fast Track']
    },

    // Course Duration
    courseDuration: {
        config: {
            filterId: 'courseDuration',
            name: 'Course Duration',
            displayName: 'Course Duration',
            type: 'checkbox',
            collegeField: 'courseDuration',
            order: 22,
            isActive: true,
            showSearch: false,
            queryOperator: '$in'
        },
        options: ['3 Months', '6 Months', '1 Year', '2 Years', '3 Years', '4 Years', '5 Years']
    },

    // Total Fees
    totalFees: {
        config: {
            filterId: 'totalFees',
            name: 'Total Fees',
            displayName: 'Total Fees',
            type: 'radio',
            collegeField: 'feesRange',
            order: 23,
            isActive: true,
            showSearch: false,
            queryOperator: '$eq'
        },
        options: ['Free', '< 1 Lakh', '1 – 3 Lakh', '3 – 5 Lakh', '5 – 7 Lakh', '7 – 10 Lakh', '10 – 15 Lakh', '> 15 Lakh']
    },

    // Rating
    rating: {
        config: {
            filterId: 'rating',
            name: 'Rating',
            displayName: 'Rating',
            type: 'radio',
            collegeField: 'ratingRange',
            order: 24,
            isActive: true,
            showSearch: false,
            queryOperator: '$eq'
        },
        options: ['4 – 5 Star', '3 – 4 Star', '2 – 3 Star', '1 – 2 Star']
    },

    // Ownership
    ownership: {
        config: {
            filterId: 'ownership',
            name: 'Ownership',
            displayName: 'Ownership',
            type: 'checkbox',
            collegeField: 'ownership',
            order: 25,
            isActive: true,
            showSearch: false,
            queryOperator: '$in'
        },
        options: ['Private', 'Public / Government', 'Public Private (PPP)']
    },

    // College Category
    collegeCategory: {
        config: {
            filterId: 'collegeCategory',
            name: 'College Category',
            displayName: 'College Category',
            type: 'checkbox',
            collegeField: 'category',
            order: 26,
            isActive: true,
            showSearch: false,
            queryOperator: '$in'
        },
        options: [
            'Engineering College',
            'Medical College',
            'Management Institute',
            'Polytechnic',
            'Law College',
            'Teacher Training Institute',
            'Design School',
            'Hotel Management Institute'
        ]
    },

    // University Type
    universityType: {
        config: {
            filterId: 'universityType',
            name: 'University Type',
            displayName: 'University Type',
            type: 'checkbox',
            collegeField: 'universityType',
            order: 27,
            isActive: true,
            showSearch: false,
            queryOperator: '$in'
        },
        options: [
            'Central University',
            'State University',
            'Private University',
            'Deemed University',
            'Institute of National Importance'
        ]
    }
};

const seedMoreFilters = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');

        let totalFilters = 0;
        let totalOptions = 0;

        for (const [key, data] of Object.entries(moreFiltersData)) {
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

        console.log('\n🎉 Additional filters seeded successfully!');
        console.log('\nSummary:');
        console.log(`✅ Filters created: ${totalFilters}`);
        console.log(`✅ Total options: ${totalOptions}`);
        console.log('\nFilters added:');
        console.log('- Mode of Study (5 options, checkbox)');
        console.log('- Program Type (5 options, checkbox)');
        console.log('- Course Duration (7 options, checkbox)');
        console.log('- Total Fees (8 options, radio)');
        console.log('- Rating (4 options, radio)');
        console.log('- Ownership (3 options, checkbox)');
        console.log('- College Category (8 options, checkbox)');
        console.log('- University Type (5 options, checkbox)');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding filters:', error);
        process.exit(1);
    }
};

seedMoreFilters();
