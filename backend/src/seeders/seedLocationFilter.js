const mongoose = require('mongoose');
require('dotenv').config();
const FilterConfig = require('../models/FilterConfig');
const FilterOption = require('../models/FilterOption');

// Comprehensive Indian cities by state
const locationData = {
    'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad', 'Thane', 'Kolhapur', 'Solapur'],
    'Delhi': ['New Delhi', 'North Delhi', 'South Delhi', 'East Delhi', 'West Delhi'],
    'Karnataka': ['Bangalore', 'Mysore', 'Mangalore', 'Hubli', 'Belgaum', 'Davangere'],
    'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli'],
    'Telangana': ['Hyderabad', 'Warangal', 'Nizamabad', 'Khammam'],
    'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Agra', 'Varanasi', 'Meerut', 'Allahabad', 'Noida', 'Ghaziabad'],
    'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar'],
    'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer', 'Bikaner'],
    'West Bengal': ['Kolkata', 'Howrah', 'Durgapur', 'Asansol', 'Siliguri'],
    'Madhya Pradesh': ['Bhopal', 'Indore', 'Jabalpur', 'Gwalior', 'Ujjain'],
    'Haryana': ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Rohtak', 'Hisar'],
    'Punjab': ['Chandigarh', 'Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala'],
    'Bihar': ['Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Darbhanga'],
    'Odisha': ['Bhubaneswar', 'Cuttack', 'Rourkela', 'Puri', 'Berhampur'],
    'Kerala': ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam'],
    'Assam': ['Guwahati', 'Silchar', 'Dibrugarh', 'Jorhat'],
    'Jharkhand': ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro'],
    'Uttarakhand': ['Dehradun', 'Haridwar', 'Roorkee', 'Haldwani'],
    'Chhattisgarh': ['Raipur', 'Bhilai', 'Bilaspur', 'Korba'],
    'Himachal Pradesh': ['Shimla', 'Dharamshala', 'Solan', 'Mandi'],
    'Goa': ['Panaji', 'Margao', 'Vasco da Gama'],
    'Puducherry': ['Puducherry', 'Karaikal'],
    'Jammu and Kashmir': ['Srinagar', 'Jammu'],
    'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Tirupati']
};

const seedLocationFilter = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');

        // Delete existing location filters
        await FilterConfig.deleteMany({ filterId: { $in: ['city', 'state'] } });
        await FilterOption.deleteMany({ filterId: { $in: ['city', 'state'] } });

        // Create City Filter Configuration
        const cityFilter = await FilterConfig.create({
            filterId: 'city',
            name: 'City',
            displayName: 'City',
            type: 'checkbox',
            collegeField: 'location.city',
            order: 1,
            isActive: true,
            showSearch: true, // Enable search for cities
            queryOperator: '$in'
        });

        console.log('✅ City filter configuration created');

        // Create State Filter Configuration
        const stateFilter = await FilterConfig.create({
            filterId: 'state',
            name: 'State',
            displayName: 'State',
            type: 'checkbox',
            collegeField: 'location.state',
            order: 2,
            isActive: true,
            showSearch: true, // Enable search for states
            queryOperator: '$in'
        });

        console.log('✅ State filter configuration created');

        // Create State Options
        const states = Object.keys(locationData);
        const stateOptions = [];

        for (let i = 0; i < states.length; i++) {
            stateOptions.push({
                filterId: 'state',
                value: states[i],
                label: states[i],
                order: i
            });
        }

        await FilterOption.insertMany(stateOptions);
        console.log(`✅ Created ${states.length} state options`);

        // Create City Options
        const cityOptions = [];
        let order = 0;

        for (const [state, cities] of Object.entries(locationData)) {
            for (const city of cities) {
                cityOptions.push({
                    filterId: 'city',
                    value: city,
                    label: city, // Just city name, no state
                    order: order++,
                    metadata: { state } // Store state info in metadata
                });
            }
        }

        await FilterOption.insertMany(cityOptions);
        console.log(`✅ Created ${cityOptions.length} city options`);

        console.log('\n🎉 Location filter seeded successfully!');
        console.log('\nSummary:');
        console.log(`- States: ${states.length}`);
        console.log(`- Cities: ${cityOptions.length}`);
        console.log('- Both filters have search enabled');
        console.log('- Cities show only city name');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding location filter:', error);
        process.exit(1);
    }
};

seedLocationFilter();
