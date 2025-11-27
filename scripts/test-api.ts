import axios from 'axios';

const BASE_URL = 'http://localhost:3000/api';

async function testAPI() {
    try {
        console.log('--- Starting API Verification ---');

        // 1. Register Client
        console.log('\n1. Registering Client...');
        const clientEmail = `client_${Date.now()}@test.com`;
        let clientToken = '';

        try {
            const clientRegRes = await axios.post(`${BASE_URL}/auth/register`, {
                email: clientEmail,
                password: 'password123',
                role: 'CLIENT'
            });
            console.log('Client Register Status:', clientRegRes.status);
            console.log('Client Register Response:', clientRegRes.data);
        } catch (e: any) {
            console.log('Client Register Error (might exist):', e.response?.data || e.message);
        }

        // 2. Login Client
        console.log('\n2. Logging in Client...');
        const clientLoginRes = await axios.post(`${BASE_URL}/auth/login`, {
            email: clientEmail,
            password: 'password123'
        });
        console.log('Client Login Status:', clientLoginRes.status);
        clientToken = clientLoginRes.data.token;
        if (!clientToken) throw new Error('Failed to get client token');

        // 3. Register Admin
        console.log('\n3. Registering Admin...');
        const adminEmail = `admin_${Date.now()}@test.com`;
        let adminToken = '';

        try {
            const adminRegRes = await axios.post(`${BASE_URL}/auth/register`, {
                email: adminEmail,
                password: 'admin123',
                role: 'ADMIN'
            });
            console.log('Admin Register Status:', adminRegRes.status);
            console.log('Admin Register Response:', adminRegRes.data);
        } catch (e: any) {
            console.log('Admin Register Error (might exist):', e.response?.data || e.message);
        }

        // 4. Login Admin
        console.log('\n4. Logging in Admin...');
        const adminLoginRes = await axios.post(`${BASE_URL}/auth/login`, {
            email: adminEmail,
            password: 'admin123'
        });
        console.log('Admin Login Status:', adminLoginRes.status);
        adminToken = adminLoginRes.data.token;
        if (!adminToken) throw new Error('Failed to get admin token');

        // 5. Create Product (Admin)
        console.log('\n5. Creating Product (Admin)...');
        const productRes = await axios.post(`${BASE_URL}/products`, {
            name: 'Growth Fund',
            description: 'High risk, high reward',
            price: 10.50,
            minInvest: 500
        }, {
            headers: { 'Authorization': `Bearer ${adminToken}` }
        });
        console.log('Create Product Status:', productRes.status);
        console.log('Product Data:', productRes.data);
        const productId = productRes.data.id;

        // 6. List Products (Public)
        console.log('\n6. Listing Products...');
        const listProductsRes = await axios.get(`${BASE_URL}/products`);
        console.log('List Products Status:', listProductsRes.status);
        console.log('Number of Products:', listProductsRes.data.length);

        // 7. Create Order (Client)
        console.log('\n7. Creating Order (Client)...');
        const orderRes = await axios.post(`${BASE_URL}/orders`, {
            items: [{ productId: productId, quantity: 100 }]
        }, {
            headers: { 'Authorization': `Bearer ${clientToken}` }
        });
        console.log('Create Order Status:', orderRes.status);
        console.log('Order Data:', orderRes.data);
        const orderId = orderRes.data.id;

        // 8. Approve Order (Admin)
        console.log('\n8. Approving Order (Admin)...');
        const approveRes = await axios.patch(`${BASE_URL}/orders/${orderId}/status`, {
            status: 'APPROVED'
        }, {
            headers: { 'Authorization': `Bearer ${adminToken}` }
        });
        console.log('Approve Order Status:', approveRes.status);
        console.log('Approve Data:', approveRes.data);

        console.log('\n--- Verification Complete ---');
    } catch (error: any) {
        console.error('Test Failed:', error.response?.data || error.message);
    }
}

testAPI();
