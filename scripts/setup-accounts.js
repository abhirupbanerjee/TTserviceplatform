const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api';

async function createDefaultAccounts() {
    try {
        console.log('Creating default accounts...\n');

        // Create Admin
        console.log('1. Creating Admin account...');
        try {
            await axios.post(`${BASE_URL}/auth/register`, {
                email: 'admin@ttunitrust.com',
                password: 'admin123',
                role: 'ADMIN'
            });
            console.log('✅ Admin created: admin@ttunitrust.com / admin123');
        } catch (e) {
            console.log('⚠️  Admin might already exist');
        }

        // Create Client
        console.log('\n2. Creating Client account...');
        try {
            await axios.post(`${BASE_URL}/auth/register`, {
                email: 'client@test.com',
                password: 'client123',
                role: 'CLIENT'
            });
            console.log('✅ Client created: client@test.com / client123');
        } catch (e) {
            console.log('⚠️  Client might already exist');
        }

        console.log('\n✅ Setup complete!\n');
        console.log('You can now login with:');
        console.log('  Admin:  admin@ttunitrust.com / admin123');
        console.log('  Client: client@test.com / client123');

    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

createDefaultAccounts();
