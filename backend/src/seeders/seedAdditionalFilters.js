const mongoose = require('mongoose');
require('dotenv').config();
const FilterConfig = require('../models/FilterConfig');
const FilterOption = require('../models/FilterOption');

const filterData = {
    // Approval / Agency
    approval: {
        config: {
            filterId: 'approval',
            name: 'Approval',
            displayName: 'Approval / Agency',
            type: 'checkbox',
            collegeField: 'approvals',
            order: 10,
            isActive: true,
            showSearch: false,
            queryOperator: '$in'
        },
        options: ['UGC', 'AICTE', 'NMC / MCI', 'PCI', 'INC', 'BCI', 'AIU']
    },

    // Accreditation
    accreditation: {
        config: {
            filterId: 'accreditation',
            name: 'Accreditation',
            displayName: 'Accreditation',
            type: 'checkbox',
            collegeField: 'accreditation',
            order: 11,
            isActive: true,
            showSearch: false,
            queryOperator: '$in'
        },
        options: ['NAAC A++', 'NAAC A+', 'NAAC A', 'NAAC B++', 'NBA Accredited', 'ISO Certified']
    },

    // Exams Accepted
    examsAccepted: {
        config: {
            filterId: 'examsAccepted',
            name: 'Exams Accepted',
            displayName: 'Exams Accepted',
            type: 'checkbox',
            collegeField: 'examsAccepted',
            order: 12,
            isActive: true,
            showSearch: true, // Many options, enable search
            queryOperator: '$in'
        },
        options: [
            // School / Board Level
            'CBSE 12th',
            'ISC',
            'State Board 12th',
            'Tamil Nadu HSC',
            'Maharashtra HSC',
            'UP Board 12th',
            'RBSE 12th',
            'GSEB HSC',
            'MPBSE 12th',
            'ICSE / CBSE 10th',
            // National Level
            'JEE Main',
            'JEE Advanced',
            'NEET',
            'CUET (UG)',
            'CUET-PG',
            'CAT',
            'MAT',
            'XAT',
            'GATE',
            'CLAT',
            // State / Regional
            'MHT CET',
            'KCET',
            'WBJEE',
            'COMEDK UGET',
            'AP EAMCET',
            'TS EAMCET',
            'KEAM',
            'GUJCET',
            'OJEE',
            'CG PET'
        ]
    },

    // Gender
    gender: {
        config: {
            filterId: 'gender',
            name: 'Gender',
            displayName: 'Gender',
            type: 'radio',
            collegeField: 'gender',
            order: 13,
            isActive: true,
            showSearch: false,
            queryOperator: '$eq'
        },
        options: ['Co-Educational', 'Boys Only', 'Girls Only']
    },

    // Placement Available
    placementAvailable: {
        config: {
            filterId: 'placementAvailable',
            name: 'Placement',
            displayName: 'Placement',
            type: 'radio',
            collegeField: 'placement.available',
            order: 14,
            isActive: true,
            showSearch: false,
            queryOperator: '$eq'
        },
        options: ['Yes', 'No']
    },

    // Average Package Range
    averagePackage: {
        config: {
            filterId: 'averagePackage',
            name: 'Average Package',
            displayName: 'Average Package',
            type: 'radio',
            collegeField: 'placement.averagePackageRange',
            order: 15,
            isActive: true,
            showSearch: false,
            queryOperator: '$eq'
        },
        options: ['< 3 LPA', '3 – 6 LPA', '6 – 10 LPA', '> 10 LPA']
    },

    // Admission Status
    admissionStatus: {
        config: {
            filterId: 'admissionStatus',
            name: 'Admission Status',
            displayName: 'Admission Status',
            type: 'radio',
            collegeField: 'admissionStatus',
            order: 16,
            isActive: true,
            showSearch: false,
            queryOperator: '$eq'
        },
        options: ['Open', 'Closed', 'Upcoming']
    }
};

const seedAdditionalFilters = async () => {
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
            const filter = await FilterConfig.create(data.config);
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
        console.log('- Approval / Agency (7 options)');
        console.log('- Accreditation (6 options)');
        console.log('- Exams Accepted (31 options, searchable)');
        console.log('- Gender (3 options, radio)');
        console.log('- Placement (2 options, radio)');
        console.log('- Average Package (4 options, radio)');
        console.log('- Admission Status (3 options, radio)');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding filters:', error);
        process.exit(1);
    }
};

seedAdditionalFilters();
