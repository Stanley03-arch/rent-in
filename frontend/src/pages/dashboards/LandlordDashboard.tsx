import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { propertyService } from '../../services/api';
import { LogOut, Home, Plus, Trash2, MapPin, DollarSign, LayoutDashboard, Settings, User, BarChart3, X, Save, TrendingUp, Users, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, Legend
} from 'recharts';

interface Property {
    id: number;
    title: string;
    description: string;
    price_kes: string;
    town: string;
    status: string;
    property_type: string;
}

// --- Sub-components ---

const AnalyticsView = () => {
    // Mock Data
    const revenueData = [
        { name: 'Jan', revenue: 40000 },
        { name: 'Feb', revenue: 30000 },
        { name: 'Mar', revenue: 55000 },
        { name: 'Apr', revenue: 80000 },
        { name: 'May', revenue: 65000 },
        { name: 'Jun', revenue: 105000 },
        { name: 'Jul', revenue: 120000 },
    ];

    const occupancyData = [
        { name: 'Apartments', occupied: 8, vacant: 2 },
        { name: 'Maisonettes', occupied: 3, vacant: 0 },
        { name: 'Offices', occupied: 12, vacant: 8 },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-900">Analytics Overview</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Revenue Chart */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                        <TrendingUp className="h-5 w-5 mr-2 text-green-500" />
                        Revenue Growth (YTD)
                    </h3>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueData}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                />
                                <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Occupancy Chart */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                        <Home className="h-5 w-5 mr-2 text-blue-500" />
                        Occupancy by Type
                    </h3>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={occupancyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis />
                                <Tooltip cursor={{ fill: 'transparent' }} />
                                <Legend />
                                <Bar dataKey="occupied" name="Occupied" fill="#10B981" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="vacant" name="Vacant" fill="#EF4444" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Quick Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'Total Revenue', value: 'KES 2.4M', icon: CreditCard, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                    { label: 'Avg. Lease Time', value: '14 Months', icon: BarChart3, color: 'text-amber-600', bg: 'bg-amber-50' },
                    { label: 'Tenant Satisfaction', value: '4.8/5.0', icon: Users, color: 'text-pink-600', bg: 'bg-pink-50' },
                ].map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
                        <div className={`p-4 rounded-xl mr-4 ${stat.bg}`}>
                            <stat.icon className={`h-6 w-6 ${stat.color}`} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                            <h4 className="text-2xl font-bold text-gray-900">{stat.value}</h4>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const SettingsView = () => {
    const [profile, setProfile] = useState({
        username: 'landlord_demo',
        email: 'landlord@demo.com',
        phone: '+254700000000',
        notifications: true
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setProfile({ ...profile, [e.target.name]: value });
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-900">Account Settings</h2>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h3 className="text-lg font-medium text-gray-900">Profile Information</h3>
                    <p className="text-sm text-gray-500">Update your account's public profile and private details.</p>
                </div>
                <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                            <input
                                name="username"
                                value={profile.username}
                                onChange={handleChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-gray-50 focus:bg-white transition-colors"
                                disabled
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <input
                                name="email"
                                value={profile.email}
                                onChange={handleChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                            <input
                                name="phone"
                                value={profile.phone}
                                onChange={handleChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h3 className="text-lg font-medium text-gray-900">Notifications</h3>
                    <p className="text-sm text-gray-500">Manage how you receive alerts.</p>
                </div>
                <div className="p-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <input
                                id="notifications"
                                name="notifications"
                                type="checkbox"
                                checked={profile.notifications}
                                onChange={handleChange}
                                className="h-5 w-5 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                            />
                            <label htmlFor="notifications" className="ml-3 block text-sm font-medium text-gray-700">
                                Email Notifications
                            </label>
                        </div>
                        <span className="text-sm text-gray-500">Receive booking requests via email</span>
                    </div>
                </div>
            </div>

            <div className="flex justify-end">
                <button className="flex items-center px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
                    <Save className="h-5 w-5 mr-2" />
                    Save Changes
                </button>
            </div>
        </div>
    );
};

// --- Main Layout ---

const LandlordDashboard = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [activeTab, setActiveTab] = useState<'dashboard' | 'analytics' | 'settings'>('dashboard');
    const [properties, setProperties] = useState<Property[]>([]);
    const [showAddModal, setShowAddModal] = useState(false);
    const [loading, setLoading] = useState(true);

    // Form State
    const [newProperty, setNewProperty] = useState({
        title: '', description: '', price_kes: '', town: '',
        county: 'Nairobi', subcounty: 'Westlands', estate: 'None',
        property_type: 'apartment', number_of_rooms: 1, address: '', amenities: []
    });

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
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (window.confirm('Are you sure you want to delete this property?')) {
            try {
                await propertyService.delete(id);
                setProperties(properties.filter(p => p.id !== id));
            } catch (error) {
                console.error(error);
                alert('Failed to delete property');
            }
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setNewProperty({ ...newProperty, [e.target.name]: e.target.value });
    };

    const handleCreateSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await propertyService.create(newProperty);
            setShowAddModal(false);
            fetchProperties();
        } catch (error) {
            console.error(error);
            alert('Failed to create property');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans flex text-gray-800">

            {/* Sidebar */}
            <aside className="hidden lg:flex flex-col w-64 bg-gray-900 border-r border-gray-800 text-white transition-all duration-300">
                <div className="h-20 flex items-center px-8 border-b border-gray-800">
                    <div className="bg-gradient-to-tr from-indigo-500 to-purple-500 p-2 rounded-lg mr-3">
                        <Home className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-xl font-bold tracking-wide">Rent In</span>
                </div>

                <div className="flex-1 py-8 px-4 space-y-2">
                    <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Management</p>
                    <button
                        onClick={() => setActiveTab('dashboard')}
                        className={`w-full flex items-center px-4 py-3 rounded-xl transition-all font-medium ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}
                    >
                        <LayoutDashboard className="h-5 w-5 mr-3" />
                        Dashboard
                    </button>
                    <button
                        onClick={() => setActiveTab('analytics')}
                        className={`w-full flex items-center px-4 py-3 rounded-xl transition-all font-medium ${activeTab === 'analytics' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}
                    >
                        <BarChart3 className="h-5 w-5 mr-3" />
                        Analytics
                    </button>
                    <button
                        onClick={() => setActiveTab('settings')}
                        className={`w-full flex items-center px-4 py-3 rounded-xl transition-all font-medium ${activeTab === 'settings' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}
                    >
                        <Settings className="h-5 w-5 mr-3" />
                        Settings
                    </button>
                </div>

                <div className="p-4 border-t border-gray-800">
                    <button
                        onClick={() => {
                            localStorage.clear();
                            navigate('/login');
                        }}
                        className="flex items-center w-full px-4 py-3 text-gray-400 hover:text-white hover:bg-red-500/10 hover:text-red-400 rounded-xl transition-colors"
                    >
                        <LogOut className="h-5 w-5 mr-3" />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

                {/* Header */}
                <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
                    <div className="flex items-center justify-between h-20 px-8">
                        <h1 className="text-2xl font-bold text-gray-900 capitalize">
                            {activeTab === 'dashboard' ? 'Landlord Portal' : activeTab}
                        </h1>
                        <div className="flex items-center space-x-4">
                            <div className="hidden md:flex flex-col items-end">
                                <span className="text-sm font-semibold text-gray-900">{username}</span>
                                <span className="text-xs text-gray-500">Property Manager</span>
                            </div>
                            <div className="h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold border border-indigo-200">
                                {username.charAt(0).toUpperCase()}
                            </div>
                            <button
                                onClick={() => {
                                    localStorage.clear();
                                    navigate('/login');
                                }}
                                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                title="Logout"
                            >
                                <LogOut className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-4 sm:p-8 bg-gray-50">
                    <div className="max-w-7xl mx-auto">

                        {/* Dashboard View */}
                        {activeTab === 'dashboard' && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                                {/* Stats Cards (Mock) */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                                                <Home className="h-6 w-6" />
                                            </div>
                                            <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-lg">+2.5%</span>
                                        </div>
                                        <p className="text-sm text-gray-500 font-medium">Total Properties</p>
                                        <h3 className="text-3xl font-bold text-gray-900">{properties.length}</h3>
                                    </div>
                                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                                                <User className="h-6 w-6" />
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-500 font-medium">Active Tenants</p>
                                        <h3 className="text-3xl font-bold text-gray-900">12</h3>
                                    </div>
                                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
                                                <DollarSign className="h-6 w-6" />
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-500 font-medium">Total Revenue (Mo)</p>
                                        <h3 className="text-3xl font-bold text-gray-900">KES 480k</h3>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <h2 className="text-xl font-bold text-gray-900">Property Listings</h2>
                                    <button
                                        onClick={() => setShowAddModal(true)}
                                        className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl font-medium"
                                    >
                                        <Plus className="h-5 w-5 mr-2" />
                                        Add Property
                                    </button>
                                </div>

                                {/* Properties List */}
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                                    <div className="overflow-x-auto">
                                        <table className="min-w-full divide-y divide-gray-200">
                                            <thead className="bg-gray-50">
                                                <tr>
                                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Property</th>
                                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Price (KES)</th>
                                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
                                                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-white divide-y divide-gray-200">
                                                {loading ? (
                                                    <tr>
                                                        <td colSpan={5} className="px-6 py-10 text-center text-sm text-gray-500">
                                                            Loading properties...
                                                        </td>
                                                    </tr>
                                                ) : properties.length === 0 ? (
                                                    <tr>
                                                        <td colSpan={5} className="px-6 py-10 text-center text-sm text-gray-500">
                                                            No properties listed yet.
                                                        </td>
                                                    </tr>
                                                ) : (
                                                    properties.map((property) => (
                                                        <tr key={property.id} className="hover:bg-gray-50 transition-colors">
                                                            <td className="px-6 py-4 whitespace-nowrap">
                                                                <div className="flex items-center">
                                                                    <div className="h-10 w-10 flex-shrink-0 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-500">
                                                                        <Home className="h-5 w-5" />
                                                                    </div>
                                                                    <div className="ml-4">
                                                                        <div className="text-sm font-medium text-gray-900">{property.title}</div>
                                                                        <div className="text-sm text-gray-500">{property.town}</div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap">
                                                                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${property.status === 'approved' ? 'bg-green-100 text-green-800' :
                                                                    property.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                                        'bg-gray-100 text-gray-800'
                                                                    }`}>
                                                                    {property.status}
                                                                </span>
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-medium">
                                                                {parseInt(property.price_kes).toLocaleString()}
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">
                                                                {property.property_type}
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                                <button onClick={() => handleDelete(property.id)} className="text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-lg">
                                                                    <Trash2 className="h-5 w-5" />
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* Analytics View */}
                        {activeTab === 'analytics' && <AnalyticsView />}

                        {/* Settings View */}
                        {activeTab === 'settings' && <SettingsView />}

                    </div>
                </main>

                {/* Modal */}
                <AnimatePresence>
                    {showAddModal && (
                        <div className="fixed z-50 inset-0 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
                            <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity backdrop-blur-sm"
                                    onClick={() => setShowAddModal(false)}
                                />

                                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                                <motion.div
                                    initial={{ scale: 0.95, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0.95, opacity: 0 }}
                                    className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full"
                                >
                                    <form onSubmit={handleCreateSubmit} className="bg-white">
                                        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                                            <h3 className="text-lg font-bold text-gray-900" id="modal-title">Add Property</h3>
                                            <button type="button" onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-500">
                                                <X className="h-5 w-5" />
                                            </button>
                                        </div>

                                        <div className="px-6 py-6 space-y-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Property Title</label>
                                                <input name="title" required className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" onChange={handleInputChange} />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                                <textarea name="description" rows={3} required className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" onChange={handleInputChange} />
                                            </div>

                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">Price (KES)</label>
                                                    <input name="price_kes" type="number" required className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" onChange={handleInputChange} />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">Town</label>
                                                    <input name="town" required className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" onChange={handleInputChange} />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                                                    <select name="property_type" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" onChange={handleInputChange}>
                                                        <option value="apartment">Apartment</option>
                                                        <option value="maisonette">Maisonette</option>
                                                        <option value="bungalow">Bungalow</option>
                                                        <option value="office">Office</option>
                                                    </select>
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">Rooms</label>
                                                    <input name="number_of_rooms" type="number" required className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" onChange={handleInputChange} />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="px-6 py-4 bg-gray-50 flex flex-row-reverse gap-3">
                                            <button type="submit" className="w-full sm:w-auto inline-flex justify-center rounded-xl border border-transparent shadow-sm px-6 py-2.5 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                                                List Property
                                            </button>
                                            <button type="button" onClick={() => setShowAddModal(false)} className="w-full sm:w-auto inline-flex justify-center rounded-xl border border-gray-300 shadow-sm px-6 py-2.5 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                                                Cancel
                                            </button>
                                        </div>
                                    </form>
                                </motion.div>
                            </div>
                        </div>
                    )}
                </AnimatePresence>

            </div>
        </div>
    );
};

export default LandlordDashboard;
