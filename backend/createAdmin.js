require('dotenv').config();
const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

// Admin credentials to create
const adminData = {
    username: 'admin',
    email: 'admin@justeducation.com',
    password: 'admin123',
    role: 'super-admin'
};

const createAdmin = async () => {
    try {
        console.log('🔄 Creating admin account...\n');

        const response = await axios.post(`${API_URL}/admin/register`, adminData);

        if (response.data.success) {
            console.log('✅ Admin account created successfully!\n');
            console.log('📋 Admin Details:');
            console.log('   Username:', adminData.username);
            console.log('   Email:', adminData.email);
            console.log('   Password:', adminData.password);
            console.log('   Role:', adminData.role);
            console.log('\n🔑 Login URL: http://localhost:5173/admin/login');
            console.log('\n💡 Use these credentials to login to the admin panel');
        }
    } catch (error) {
        if (error.response?.data?.message?.includes('already exists')) {
            console.log('ℹ️  Admin account already exists!\n');
            console.log('📋 Use these credentials to login:');
            console.log('   Email:', adminData.email);
            console.log('   Password:', adminData.password);
            console.log('\n🔑 Login URL: http://localhost:5173/admin/login');
        } else {
            console.error('❌ Error creating admin:', error.response?.data?.message || error.message);
        }
    }
};

createAdmin();
