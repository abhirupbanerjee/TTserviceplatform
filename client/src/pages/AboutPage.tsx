import React from 'react';
import { Building2, Users, Award, TrendingUp } from 'lucide-react';

const AboutPage: React.FC = () => {
    return (
        <div className="space-y-16">
            <section className="text-center space-y-4">
                <h1 className="text-4xl font-bold text-slate-900">About Trinidad Unit Trust</h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    For over 25 years, we've been helping Trinidadians build wealth through smart,
                    diversified investment strategies.
                </p>
            </section>

            <section className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
                    <p className="text-gray-600 mb-4">
                        To provide accessible, transparent, and high-performing investment products that
                        empower individuals and families to achieve their financial goals.
                    </p>
                    <p className="text-gray-600">
                        We believe that everyone deserves the opportunity to grow their wealth through
                        professional fund management, regardless of their starting point.
                    </p>
                </div>
                <div className="bg-gradient-to-br from-accent to-blue-600 rounded-2xl p-12 text-white">
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <Building2 size={40} />
                            <div>
                                <div className="text-3xl font-bold">$2.5B+</div>
                                <div className="text-blue-100">Assets Under Management</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <Users size={40} />
                            <div>
                                <div className="text-3xl font-bold">50,000+</div>
                                <div className="text-blue-100">Active Investors</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <Award size={40} />
                            <div>
                                <div className="text-3xl font-bold">25 Years</div>
                                <div className="text-blue-100">Of Excellence</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-gray-50 -mx-4 px-4 py-12 rounded-2xl">
                <h2 className="text-3xl font-bold text-center mb-8">Why Choose Us?</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="text-center">
                        <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                            <TrendingUp className="text-sky-500" size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Proven Track Record</h3>
                        <p className="text-gray-600">
                            Consistent returns that outperform market benchmarks year after year.
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                            <Users className="text-sky-500" size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Expert Management</h3>
                        <p className="text-gray-600">
                            Our team of certified professionals brings decades of combined experience.
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                            <Award className="text-sky-500" size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Fully Regulated</h3>
                        <p className="text-gray-600">
                            Licensed and regulated by the Trinidad and Tobago Securities and Exchange Commission.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
