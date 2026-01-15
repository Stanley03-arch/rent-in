import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { propertyService, bookingService } from '../../services/api';
import { LogOut, Home, Search, MapPin, DollarSign, Menu, X, Filter, Heart, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Property {
    id: number;
    title: string;
    description: string;
    price_kes: string;
    town: string;
    image: string | null;
    property_type: string;
}

const TenantDashboard = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [properties, setProperties] = useState<Property[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        const user = localStorage.getItem('username');
        if (!user) {
            navigate('/login');
        } else {
            setUsername(user);
            fetchProperties();
        }
    }, [navigate]);

    const fetchProperties = async () => {
        try {
            const response = await propertyService.getAll();
            setProperties(response.data);
        } catch (error) {
            console.error('Error fetching properties', error);
        } finally {
            setLoading(false);
        }
    };

    const handleBook = async (propertyId: number) => {
        const confirm = window.confirm('Do you want to book this property? This will initiate a booking request.');
        if (confirm) {
            try {
                const tomorrow = new Date();
                tomorrow.setDate(tomorrow.getDate() + 1);

                await bookingService.create({
                    property: propertyId,
                    start_date: tomorrow.toISOString().split('T')[0],
                    total_amount: 0
                });
                alert('Booking request sent successfully!');
            } catch (error) {
                console.error(error);
                alert('Booking failed. Please try again.');
            }
        }
    };

    const filteredProperties = properties.filter(p =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.town.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-100 font-sans flex text-gray-800">

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSidebarOpen(false)}
                        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar Navigation */}
            <motion.aside
                className={`fixed lg:static inset-y-0 left-0 w-64 bg-white shadow-xl z-50 transform lg:transform-none transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
            >
                <div className="h-full flex flex-col">
                    <div className="h-20 flex items-center px-8 border-b border-gray-100">
                        <Home className="h-8 w-8 text-indigo-600 mr-2" />
                        <span className="text-2xl font-bold text-gray-900">Rent In</span>
                    </div>

                    <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
                        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 ml-2">Menu</div>
                        <a href="#" className="flex items-center px-4 py-3 bg-indigo-50 text-indigo-600 rounded-xl transition-colors font-medium">
                            <Search className="h-5 w-5 mr-3" />
                            Find Properties
                        </a>
                        <a href="#" className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-xl transition-colors font-medium">
                            <Heart className="h-5 w-5 mr-3" />
                            Saved
                        </a>
                        <a href="#" className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-xl transition-colors font-medium">
                            <User className="h-5 w-5 mr-3" />
                            Profile
                        </a>
                    </div>

                    <div className="p-4 border-t border-gray-100">
                        <button
                            onClick={() => {
                                localStorage.clear();
                                navigate('/login');
                            }}
                            className="flex items-center w-full px-4 py-3 text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-xl transition-colors font-medium"
                        >
                            <LogOut className="h-5 w-5 mr-3" />
                            Logout
                        </button>
                    </div>
                </div>
            </motion.aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

                {/* Top Header */}
                <header className="bg-white shadow-sm border-b border-gray-200 lg:hidden">
                    <div className="flex items-center justify-between h-16 px-4 sm:px-6">
                        <button onClick={() => setSidebarOpen(true)} className="text-gray-500 hover:text-gray-700">
                            <Menu className="h-6 w-6" />
                        </button>
                        <span className="font-semibold text-gray-900">Discover</span>
                        <button
                            onClick={() => {
                                localStorage.clear();
                                navigate('/login');
                            }}
                            className="text-gray-500 hover:text-red-600"
                        >
                            <LogOut className="h-6 w-6" />
                        </button>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-4 sm:p-8">
                    <div className="max-w-6xl mx-auto">
                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">Find your next space</h1>
                                <p className="mt-1 text-gray-500">Welcome back, {username}</p>
                            </div>
                            <button
                                onClick={() => {
                                    localStorage.clear();
                                    navigate('/login');
                                }}
                                className="hidden lg:flex items-center px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-red-600 transition-colors shadow-sm font-medium"
                            >
                                <LogOut className="h-4 w-4 mr-2" />
                                Logout
                            </button>
                        </div>

                        {/* Search Bar */}
                        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row gap-4 items-center">
                            <div className="relative flex-1 w-full">
                                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search by title, town, or keywords..."
                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <button className="flex items-center px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-medium">
                                <Filter className="h-5 w-5 mr-2" />
                                Filters
                            </button>
                        </div>

                        {loading ? (
                            <div className="flex justify-center py-20">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredProperties.map((property) => (
                                    <motion.div
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        key={property.id}
                                        className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 overflow-hidden flex flex-col group"
                                    >
                                        <div className="h-56 bg-gray-200 relative overflow-hidden">
                                            {property.image ? (
                                                <img src={property.image} alt={property.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-indigo-50 text-indigo-200">
                                                    <Home className="h-16 w-16" />
                                                </div>
                                            )}
                                            <div className="absolute top-3 right-3">
                                                <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide text-indigo-600 shadow-sm">
                                                    {property.property_type}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="p-6 flex-1 flex flex-col">
                                            <div className="flex items-start justify-between mb-2">
                                                <h3 className="text-lg font-bold text-gray-900 line-clamp-1 group-hover:text-indigo-600 transition-colors">{property.title}</h3>
                                            </div>
                                            <div className="flex items-center text-sm text-gray-500 mb-4">
                                                <MapPin className="h-4 w-4 mr-1 text-gray-400" />
                                                {property.town}
                                            </div>
                                            <p className="text-gray-600 text-sm line-clamp-2 mb-6 flex-1">
                                                {property.description}
                                            </p>

                                            <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                                                <div>
                                                    <p className="text-xs text-gray-400 font-medium uppercase">Price</p>
                                                    <div className="flex items-center text-indigo-600 font-bold text-xl">
                                                        <span className="text-sm mr-0.5">KES</span>
                                                        {parseInt(property.price_kes).toLocaleString()}
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => handleBook(property.id)}
                                                    className="px-5 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-indigo-600 focus:ring-4 focus:ring-indigo-200 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                                                >
                                                    Book Now
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}

                        {!loading && filteredProperties.length === 0 && (
                            <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-gray-300">
                                <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Search className="h-8 w-8 text-gray-400" />
                                </div>
                                <h3 className="text-lg font-medium text-gray-900">No properties found</h3>
                                <p className="text-gray-500">Try adjusting your search terms.</p>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default TenantDashboard;
