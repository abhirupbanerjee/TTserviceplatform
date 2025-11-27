import React from 'react';
import { PieChart, BarChart3, LineChart, Shield } from 'lucide-react';

const ServicesPage: React.FC = () => {
    return (
        <div className="space-y-16">
            <section className="text-center space-y-4">
                <h1 className="text-4xl font-bold text-slate-900">Our Services</h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Comprehensive investment solutions tailored to your financial goals and risk tolerance.
                </p>
            </section>

            <section className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
                    <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mb-4 text-sky-500">
                        <PieChart size={32} />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Balanced Funds</h3>
                    <p className="text-gray-600 mb-4">
                        A mix of equities and fixed income securities designed to provide steady growth
                        with moderate risk. Ideal for investors seeking a balanced approach.
                    </p>
                    <ul className="space-y-2 text-gray-600">
                        <li className="flex items-start">
                            <span className="text-sky-500 mr-2">•</span>
                            <span>Diversified portfolio across multiple sectors</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-sky-500 mr-2">•</span>
                            <span>Quarterly dividend distributions</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-sky-500 mr-2">•</span>
                            <span>Professional rebalancing</span>
                        </li>
                    </ul>
                </div>

                <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
                    <div className="bg-green-50 w-16 h-16 rounded-full flex items-center justify-center mb-4 text-green-600">
                        <BarChart3 size={32} />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Growth Funds</h3>
                    <p className="text-gray-600 mb-4">
                        Equity-focused portfolios targeting capital appreciation. Best suited for
                        long-term investors with higher risk tolerance.
                    </p>
                    <ul className="space-y-2 text-gray-600">
                        <li className="flex items-start">
                            <span className="text-green-600 mr-2">•</span>
                            <span>Focus on high-growth companies</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-green-600 mr-2">•</span>
                            <span>Active management strategy</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-green-600 mr-2">•</span>
                            <span>Historical returns above market average</span>
                        </li>
                    </ul>
                </div>

                <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
                    <div className="bg-purple-50 w-16 h-16 rounded-full flex items-center justify-center mb-4 text-purple-600">
                        <LineChart size={32} />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Income Funds</h3>
                    <p className="text-gray-600 mb-4">
                        Conservative portfolios emphasizing regular income through bonds and
                        dividend-paying stocks. Perfect for retirees and income-focused investors.
                    </p>
                    <ul className="space-y-2 text-gray-600">
                        <li className="flex items-start">
                            <span className="text-purple-600 mr-2">•</span>
                            <span>Monthly income distributions</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-purple-600 mr-2">•</span>
                            <span>Capital preservation focus</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-purple-600 mr-2">•</span>
                            <span>Low volatility</span>
                        </li>
                    </ul>
                </div>

                <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
                    <div className="bg-orange-50 w-16 h-16 rounded-full flex items-center justify-center mb-4 text-orange-600">
                        <Shield size={32} />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Money Market Funds</h3>
                    <p className="text-gray-600 mb-4">
                        Ultra-safe, liquid investments in short-term securities. Ideal for parking
                        cash while earning better returns than traditional savings accounts.
                    </p>
                    <ul className="space-y-2 text-gray-600">
                        <li className="flex items-start">
                            <span className="text-orange-600 mr-2">•</span>
                            <span>High liquidity - withdraw anytime</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-orange-600 mr-2">•</span>
                            <span>Minimal risk exposure</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-orange-600 mr-2">•</span>
                            <span>Competitive interest rates</span>
                        </li>
                    </ul>
                </div>
            </section>

            <section className="bg-gradient-to-r from-primary to-slate-700 text-white p-12 rounded-2xl text-center">
                <h2 className="text-3xl font-bold mb-4">Ready to Start Investing?</h2>
                <p className="text-lg mb-6 text-blue-100">
                    Open an account today and take the first step toward financial freedom.
                </p>
                <a
                    href="/login"
                    className="inline-block bg-sky-500 px-8 py-3 rounded-lg font-semibold hover:bg-sky-600 transition"
                >
                    Get Started Now
                </a>
            </section>
        </div>
    );
};

export default ServicesPage;
