import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ShoppingCart, Plus, Minus, CreditCard } from 'lucide-react';

interface Product {
    id: string;
    name: string;
    description: string;
    price: string;
    minInvest: string;
}

interface CartItem {
    product: Product;
    quantity: number;
}

const ClientDashboard: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [showCart, setShowCart] = useState(false);
    const [orders, setOrders] = useState<any[]>([]);
    const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');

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

    const addToCart = (product: Product) => {
        const existing = cart.find(item => item.product.id === product.id);
        if (existing) {
            setCart(cart.map(item =>
                item.product.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ));
        } else {
            setCart([...cart, { product, quantity: 1 }]);
        }
    };

    const updateQuantity = (productId: string, delta: number) => {
        setCart(cart.map(item => {
            if (item.product.id === productId) {
                const newQty = Math.max(0, item.quantity + delta);
                return { ...item, quantity: newQty };
            }
            return item;
        }).filter(item => item.quantity > 0));
    };

    const getTotalAmount = () => {
        return cart.reduce((sum, item) => sum + (Number(item.product.price) * item.quantity), 0);
    };

    const handleCheckout = async () => {
        if (cart.length === 0) return;

        try {
            const items = cart.map(item => ({
                productId: item.product.id,
                quantity: item.quantity
            }));

            await axios.post('/api/orders', { items });
            alert('Order placed successfully! Awaiting admin approval.');
            setCart([]);
            setShowCart(false);
            loadOrders();
        } catch (err: any) {
            alert('Failed to place order: ' + (err.response?.data?.message || 'Unknown error'));
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Client Dashboard</h1>
                <button
                    onClick={() => setShowCart(!showCart)}
                    className="relative bg-sky-500 text-white px-6 py-2 rounded-lg hover:bg-sky-600 transition flex items-center gap-2"
                >
                    <ShoppingCart size={20} />
                    Cart
                    {cart.length > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">
                            {cart.length}
                        </span>
                    )}
                </button>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200">
                <div className="flex gap-4">
                    <button
                        onClick={() => setActiveTab('products')}
                        className={`pb-2 px-4 font-medium transition ${activeTab === 'products'
                                ? 'border-b-2 border-sky-500 text-sky-500'
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        Browse Products
                    </button>
                    <button
                        onClick={() => setActiveTab('orders')}
                        className={`pb-2 px-4 font-medium transition ${activeTab === 'orders'
                                ? 'border-b-2 border-sky-500 text-sky-500'
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        My Orders
                    </button>
                </div>
            </div>

            {/* Products Tab */}
            {activeTab === 'products' && (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map(product => (
                        <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
                            <div className="h-2 bg-gradient-to-r from-accent to-blue-600"></div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                                <p className="text-gray-600 mb-4 h-12 overflow-hidden">{product.description}</p>
                                <div className="flex justify-between items-center mb-4">
                                    <div>
                                        <span className="text-xs text-gray-500 uppercase">Unit Price</span>
                                        <div className="font-bold text-lg">${Number(product.price).toFixed(2)}</div>
                                    </div>
                                    <div>
                                        <span className="text-xs text-gray-500 uppercase">Min Invest</span>
                                        <div className="font-bold text-lg">${Number(product.minInvest).toFixed(2)}</div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => addToCart(product)}
                                    className="w-full bg-sky-500 text-white py-2 rounded font-medium hover:bg-sky-600 transition"
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
                <div className="bg-white rounded-xl shadow-md overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {orders.map(order => (
                                <tr key={order.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 text-sm font-mono">{order.id.slice(0, 8)}...</td>
                                    <td className="px-6 py-4 text-sm">{new Date(order.createdAt).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 text-sm font-semibold">${Number(order.totalAmount).toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${order.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                                                order.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                                                    'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Cart Sidebar */}
            {showCart && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end" onClick={() => setShowCart(false)}>
                    <div className="bg-white w-full max-w-md h-full overflow-y-auto p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>

                        {cart.length === 0 ? (
                            <p className="text-gray-500 text-center py-8">Your cart is empty</p>
                        ) : (
                            <>
                                <div className="space-y-4 mb-6">
                                    {cart.map(item => (
                                        <div key={item.product.id} className="bg-gray-50 p-4 rounded-lg">
                                            <h3 className="font-semibold mb-2">{item.product.name}</h3>
                                            <div className="flex justify-between items-center">
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => updateQuantity(item.product.id, -1)}
                                                        className="bg-gray-200 p-1 rounded hover:bg-gray-300"
                                                    >
                                                        <Minus size={16} />
                                                    </button>
                                                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.product.id, 1)}
                                                        className="bg-gray-200 p-1 rounded hover:bg-gray-300"
                                                    >
                                                        <Plus size={16} />
                                                    </button>
                                                </div>
                                                <div className="text-right">
                                                    <div className="text-sm text-gray-500">${Number(item.product.price).toFixed(2)} each</div>
                                                    <div className="font-bold">${(Number(item.product.price) * item.quantity).toFixed(2)}</div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="border-t pt-4 mb-6">
                                    <div className="flex justify-between items-center text-xl font-bold">
                                        <span>Total:</span>
                                        <span>${getTotalAmount().toFixed(2)}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={handleCheckout}
                                    className="w-full bg-slate-900 text-white py-3 rounded-lg font-semibold hover:bg-slate-800 transition flex items-center justify-center gap-2"
                                >
                                    <CreditCard size={20} />
                                    Proceed to Checkout
                                </button>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ClientDashboard;
