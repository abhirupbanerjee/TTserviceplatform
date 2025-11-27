import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Plus, Edit, Trash2, Check, X } from 'lucide-react';

interface Product {
    id: string;
    name: string;
    description: string;
    price: string;
    minInvest: string;
    isActive: boolean;
}

interface Order {
    id: string;
    userId: string;
    status: string;
    totalAmount: string;
    createdAt: string;
    user: { email: string };
    items: Array<{
        product: { name: string };
        quantity: number;
        unitPrice: string;
    }>;
}

const AdminDashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'products' | 'orders'>('orders');
    const [products, setProducts] = useState<Product[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [showProductModal, setShowProductModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        minInvest: ''
    });

    useEffect(() => {
        loadProducts();
        loadOrders();
    }, []);

    const loadProducts = async () => {
        try {
            const res = await axios.get('/api/products');
            setProducts(res.data);
        } catch (err) {
            console.error('Failed to load products', err);
        }
    };

    const loadOrders = async () => {
        try {
            const res = await axios.get('/api/orders');
            setOrders(res.data);
        } catch (err) {
            console.error('Failed to load orders', err);
        }
    };

    const handleCreateProduct = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingProduct) {
                await axios.put(`/api/products/${editingProduct.id}`, formData);
            } else {
                await axios.post('/api/products', formData);
            }
            setShowProductModal(false);
            setEditingProduct(null);
            setFormData({ name: '', description: '', price: '', minInvest: '' });
            loadProducts();
        } catch (err: any) {
            alert('Failed to save product: ' + (err.response?.data?.message || 'Unknown error'));
        }
    };

    const handleDeleteProduct = async (id: string) => {
        if (!confirm('Are you sure you want to delete this product?')) return;
        try {
            await axios.delete(`/api/products/${id}`);
            loadProducts();
        } catch (err) {
            alert('Failed to delete product');
        }
    };

    const handleOrderAction = async (orderId: string, status: 'APPROVED' | 'REJECTED') => {
        try {
            await axios.patch(`/api/orders/${orderId}/status`, { status });
            loadOrders();
            alert(`Order ${status.toLowerCase()} successfully`);
        } catch (err) {
            alert('Failed to update order status');
        }
    };

    const openEditModal = (product: Product) => {
        setEditingProduct(product);
        setFormData({
            name: product.name,
            description: product.description,
            price: product.price,
            minInvest: product.minInvest
        });
        setShowProductModal(true);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>

            {/* Tabs */}
            <div className="border-b border-gray-200">
                <div className="flex gap-4">
                    <button
                        onClick={() => setActiveTab('orders')}
                        className={`pb-2 px-4 font-medium transition ${activeTab === 'orders'
                                ? 'border-b-2 border-sky-500 text-sky-500'
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        Pending Requests
                    </button>
                    <button
                        onClick={() => setActiveTab('products')}
                        className={`pb-2 px-4 font-medium transition ${activeTab === 'products'
                                ? 'border-b-2 border-sky-500 text-sky-500'
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        Manage Products
                    </button>
                </div>
            </div>

            {/* Orders Tab */}
            {activeTab === 'orders' && (
                <div className="bg-white rounded-xl shadow-md overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Products</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {orders.map(order => (
                                <tr key={order.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 text-sm">{order.user?.email || 'N/A'}</td>
                                    <td className="px-6 py-4 text-sm">
                                        {order.items?.map((item, idx) => (
                                            <div key={idx}>{item.product.name} x{item.quantity}</div>
                                        ))}
                                    </td>
                                    <td className="px-6 py-4 text-sm font-semibold">${Number(order.totalAmount).toFixed(2)}</td>
                                    <td className="px-6 py-4 text-sm">{new Date(order.createdAt).toLocaleDateString()}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${order.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                                                order.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                                                    'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        {order.status === 'PENDING' && (
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleOrderAction(order.id, 'APPROVED')}
                                                    className="bg-green-500 text-white p-2 rounded hover:bg-green-600 transition"
                                                    title="Approve"
                                                >
                                                    <Check size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleOrderAction(order.id, 'REJECTED')}
                                                    className="bg-red-500 text-white p-2 rounded hover:bg-red-600 transition"
                                                    title="Reject"
                                                >
                                                    <X size={16} />
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Products Tab */}
            {activeTab === 'products' && (
                <>
                    <button
                        onClick={() => {
                            setEditingProduct(null);
                            setFormData({ name: '', description: '', price: '', minInvest: '' });
                            setShowProductModal(true);
                        }}
                        className="bg-sky-500 text-white px-6 py-2 rounded-lg hover:bg-sky-600 transition flex items-center gap-2"
                    >
                        <Plus size={20} />
                        Add New Product
                    </button>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {products.map(product => (
                            <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden">
                                <div className={`h-2 ${product.isActive ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                                    <p className="text-gray-600 mb-4 h-12 overflow-hidden">{product.description}</p>
                                    <div className="flex justify-between items-center mb-4">
                                        <div>
                                            <span className="text-xs text-gray-500 uppercase">Price</span>
                                            <div className="font-bold">${Number(product.price).toFixed(2)}</div>
                                        </div>
                                        <div>
                                            <span className="text-xs text-gray-500 uppercase">Min Invest</span>
                                            <div className="font-bold">${Number(product.minInvest).toFixed(2)}</div>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => openEditModal(product)}
                                            className="flex-1 bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition flex items-center justify-center gap-2"
                                        >
                                            <Edit size={16} />
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDeleteProduct(product.id)}
                                            className="flex-1 bg-red-500 text-white py-2 rounded hover:bg-red-600 transition flex items-center justify-center gap-2"
                                        >
                                            <Trash2 size={16} />
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {/* Product Modal */}
            {showProductModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={() => setShowProductModal(false)}>
                    <div className="bg-white rounded-xl p-8 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
                        <h2 className="text-2xl font-bold mb-6">{editingProduct ? 'Edit Product' : 'Create New Product'}</h2>
                        <form onSubmit={handleCreateProduct} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                <textarea
                                    required
                                    rows={3}
                                    className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Unit Price</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Minimum Investment</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                                    value={formData.minInvest}
                                    onChange={(e) => setFormData({ ...formData, minInvest: e.target.value })}
                                />
                            </div>
                            <div className="flex gap-2 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowProductModal(false)}
                                    className="flex-1 bg-gray-200 text-gray-700 py-2 rounded hover:bg-gray-300 transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 bg-slate-900 text-white py-2 rounded hover:bg-slate-800 transition"
                                >
                                    {editingProduct ? 'Update' : 'Create'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
