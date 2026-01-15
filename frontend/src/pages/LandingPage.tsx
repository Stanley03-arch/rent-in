import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Home, Key, Rocket, Star, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const LandingPage = () => {
    const [offsetY, setOffsetY] = useState(0);

    const handleScroll = () => setOffsetY(window.pageYOffset);

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="bg-white overflow-hidden">
            {/* Navigation */}
            <nav className="absolute w-full z-20 px-4 sm:px-6 lg:px-8 py-6">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <div className="bg-white/20 backdrop-filter backdrop-blur-lg p-2 rounded-lg">
                            <Home className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-2xl font-bold text-white tracking-wide">Rent In</span>
                    </div>
                    <div className="flex space-x-4">
                        <Link to="/login" className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium transition-colors">Log in</Link>
                        <Link to="/register" className="bg-white text-indigo-600 hover:bg-gray-100 px-4 py-2 rounded-md text-sm font-bold shadow-lg transition-transform transform hover:-translate-y-0.5">Sign up</Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="relative bg-indigo-900 overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        className="w-full h-full object-cover opacity-30"
                        src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
                        alt="Modern building"
                        style={{ transform: `translateY(${offsetY * 0.5}px)` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 to-transparent mix-blend-multiply" />
                </div>

                <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 flex flex-col items-center text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl lg:text-7xl"
                    >
                        <span className="block">Find Your Next</span>
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-400">Perfect Commercial Space</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="mt-6 max-w-lg mx-auto text-xl text-indigo-200 sm:max-w-3xl"
                    >
                        Discover Nairobi's most reliable commercial rentals. From modern office suites to spacious warehouses, we connect you with verified landlords.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center gap-4"
                    >
                        <Link to="/register" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-indigo-700 bg-white hover:bg-indigo-50 md:py-4 md:text-lg md:px-10 shadow-xl transition-all hover:shadow-2xl">
                            Get Started
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                        <a href="#features" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 bg-opacity-60 hover:bg-opacity-70 md:py-4 md:text-lg md:px-10 backdrop-blur-sm">
                            Learn More
                        </a>
                    </motion.div>
                </div>

                {/* Decorative bottom curve */}
                <div className="absolute bottom-0 w-full">
                    <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 120L1440 120V60C1440 60 1082.5 140 720 60C357.5 -20 0 60 0 60V120Z" fill="white" />
                    </svg>
                </div>
            </div>

            {/* Features Section */}
            <div id="features" className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-base font-semibold text-indigo-600 tracking-wide uppercase">Why Choose Rent In?</h2>
                        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            Better way to rent commercial property
                        </p>
                        <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                            Our platform streamlines the entire rental process for both landlords and tenants.
                        </p>
                    </div>

                    <div className="mt-20">
                        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
                            {[
                                {
                                    icon: <CheckCircle className="h-8 w-8 text-white" />,
                                    title: 'Verified Listings',
                                    desc: 'Every property is vetted to ensure authenticity and quality standards.'
                                },
                                {
                                    icon: <Rocket className="h-8 w-8 text-white" />,
                                    title: 'Fast Booking',
                                    desc: 'Instant booking requests and quick turnaround from landlords.'
                                },
                                {
                                    icon: <Shield className="h-8 w-8 text-white" />,
                                    title: 'Secure Payments',
                                    desc: 'Integrated M-Pesa payments for safe and traceable transactions.'
                                },
                                {
                                    icon: <Key className="h-8 w-8 text-white" />,
                                    title: 'Tenant Screening',
                                    desc: 'Landlords get peace of mind with our integrated tenant verification.'
                                },
                                {
                                    icon: <Star className="h-8 w-8 text-white" />,
                                    title: 'Reviews & Ratings',
                                    desc: 'Make informed decisions with community-driven feedback.'
                                },
                                {
                                    icon: <Home className="h-8 w-8 text-white" />,
                                    title: 'Diverse Portfolio',
                                    desc: 'From retail shops to corporate HQs, find exactly what you need.'
                                }
                            ].map((feature, idx) => (
                                <motion.div
                                    whileHover={{ y: -10 }}
                                    key={idx}
                                    className="relative p-8 bg-gray-50 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all"
                                >
                                    <div className="absolute top-0 -mt-6 left-1/2 transform -translate-x-1/2">
                                        <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg">
                                            {feature.icon}
                                        </div>
                                    </div>
                                    <div className="mt-8 text-center">
                                        <h3 className="text-lg font-medium text-gray-900">{feature.title}</h3>
                                        <p className="mt-2 text-base text-gray-500">{feature.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <span className="text-2xl font-bold">Rent In</span>
                        <p className="mt-4 text-gray-400">Connecting businesses with their ideal spaces across Kenya.</p>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li><Link to="/register" className="hover:text-white">Sign Up</Link></li>
                            <li><Link to="/login" className="hover:text-white">Log In</Link></li>
                            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
                        <p className="text-gray-400">Nairobi, Kenya</p>
                        <p className="text-gray-400">support@rentin.co.ke</p>
                        <p className="text-gray-400">+254 700 000 000</p>
                    </div>
                </div>
            </footer>

        </div>
    );
};

export default LandingPage;
