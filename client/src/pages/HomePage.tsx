import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowRight, TrendingUp, Shield, DollarSign } from 'lucide-react';

interface Product {
    id: string;
    name: string;
    description: string;
    price: string;
    minInvest: string;
}

const HomePage: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        axios.get('/api/products')
            .then(res => setProducts(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="space-y-16">
            {/* Hero Section */}
            <section className="text-center space-y-6 py-12">
                <h1 className="text-5xl font-extrabold text-slate-900">
                    Invest in Your <span className="text-sky-500">Future</span>
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Secure your financial freedom with Trinidad's most trusted Unit Trust products.
                    Start investing today with as little as $500.
                </p>
                <div className="flex justify-center gap-4">
                    <Link to="/login" className="bg-slate-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-slate-800 transition flex items-center">
                        Get Started <ArrowRight className="ml-2" size={20} />
                    </Link>
                    <Link to="/services" className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition">
                        Learn More
                    </Link>
                </div>
            </section>

            {/* Features */}
            <section className="grid md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
                    <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-sky-500">
                        <TrendingUp size={32} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">High Returns</h3>
                    <p className="text-gray-600">Consistent performance across all our funds over the last 10 years.</p>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
                    <div className="bg-green-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                        <Shield size={32} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Secure & Safe</h3>
                    <p className="text-gray-600">Regulated by the SEC and backed by secure financial instruments.</p>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
                    <div className="bg-purple-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-purple-600">
                        <DollarSign size={32} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Low Fees</h3>
                    <p className="text-gray-600">Industry-leading low management fees to maximize your earnings.</p>
                </div>
            </section>

            {/* Featured Products */}
            <section>
                <h2 className="text-3xl font-bold text-center mb-8">Our Top Performing Funds</h2>
                <div className="grid md:grid-cols-3 gap-6">
                    {products.slice(0, 3).map(product => (
                        <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
                            <div className="h-3 bg-sky-500"></div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                                <p className="text-gray-600 mb-4 h-12 overflow-hidden">{product.description}</p>
                                <div className="flex justify-between items-center mb-6">
                                    <div>
                                        <span className="text-xs text-gray-500 uppercase">Unit Price</span>
                                        <div className="font-bold text-lg">${Number(product.price).toFixed(2)}</div>
                                    </div>
                                    <div>
                                        <span className="text-xs text-gray-500 uppercase">Min Invest</span>
                                        <div className="font-bold text-lg">${Number(product.minInvest).toFixed(2)}</div>
                                    </div>
                                </div>
                                <Link to="/login" className="block w-full text-center bg-gray-100 text-gray-800 py-2 rounded font-medium hover:bg-gray-200 transition">
                                    View Details
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default HomePage;
