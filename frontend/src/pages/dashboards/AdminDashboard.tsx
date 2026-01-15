import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { propertyService } from '../../services/api';
import axios from 'axios';
import {
    LogOut, Users, LayoutDashboard, Plus, Trash2,
    ShieldCheck, Activity, Building, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Interfaces ---
interface User {
    id: number;
    username: string;
    email: string;
    user_type: string;
    is_online: boolean;
    phone_number: string;
}

interface Property {
    id: number;
    title: string;
    description: string;
    price_kes: string;
    town: string;
    status: string;
    property_type: string;
}

// --- Admin Dashboard Component ---
const AdminDashboard = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'dashboard' | 'users' | 'properties'>('dashboard');
    const [users, setUsers] = useState<User[]>([]);
    const [onlineUsers, setOnlineUsers] = useState<User[]>([]);
    const [properties, setProperties] = useState<Property[]>([]);
    const [loading, setLoading] = useState(true);

    // Modals
    const [showUserModal, setShowUserModal] = useState(false);
    const [showPropertyModal, setShowPropertyModal] = useState(false);

    // Form States
    const [newUser, setNewUser] = useState({
        username: '', email: '', password: '', user_type: 'tenant', phone_number: ''
    });

    const [newProperty, setNewProperty] = useState({
        title: '', description: '', price_kes: '', town: '',
        county: 'Nairobi', subcounty: 'Westlands', estate: 'None',
        property_type: 'apartment', number_of_rooms: 1, address: '', amenities: []
    });

    useEffect(() => {
        const userType = localStorage.getItem('user_type');
        if (userType !== 'admin') {
            navigate('/login');
            return;
        }
        fetchData();
        // Poll for online users every 30 seconds
        const interval = setInterval(fetchOnlineUsers, 30000);
        return () => clearInterval(interval);
    }, [navigate]);

    const fetchData = async () => {
        setLoading(true);
        try {
            await Promise.all([fetchUsers(), fetchProperties(), fetchOnlineUsers()]);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const fetchUsers = async () => {
        try {
            const response = await axios.get('http://localhost:8000/api/admin/users/', {
                headers: { Authorization: `Bearer ${localStorage.getItem('accessToken')}` }
            });
            setUsers(response.data);
        } catch (error) {
            console.error("Failed to fetch users", error);
        }
    };

    const fetchOnlineUsers = async () => {
        try {
            const response = await axios.get('http://localhost:8000/api/admin/users/online/', {
                headers: { Authorization: `Bearer ${localStorage.getItem('accessToken')}` }
            });
            setOnlineUsers(response.data);
        } catch (error) {
            console.error("Failed to fetch online users", error);
        }
    };

    const fetchProperties = async () => {
        try {
            const response = await propertyService.getAll();
            setProperties(response.data);
        } catch (error) {
            console.error("Failed to fetch properties", error);
        }
    };

    // --- Actions ---

    const handleCreateUser = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8000/api/admin/users/', newUser, {
                headers: { Authorization: `Bearer ${localStorage.getItem('accessToken')}` }
            });
            setShowUserModal(false);
            fetchUsers();
            alert('User created successfully');
            setNewUser({ username: '', email: '', password: '', user_type: 'tenant', phone_number: '' });
        } catch (error) {
            console.error(error);
            alert('Failed to create user');
        }
    };

    const handlePropertyChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setNewProperty({ ...newProperty, [e.target.name]: e.target.value });
    };

    const handleCreateProperty = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await propertyService.create(newProperty);
            setShowPropertyModal(false);
            fetchProperties();
            alert('Property created successfully');
            setNewProperty({
                title: '', description: '', price_kes: '', town: '',
                county: 'Nairobi', subcounty: 'Westlands', estate: 'None',
                property_type: 'apartment', number_of_rooms: 1, address: '', amenities: []
            });
        } catch (error) {
            console.error(error);
            alert('Failed to create property');
        }
    };

    const handleDeleteUser = async (id: number) => {
        if (!window.confirm('Delete this user?')) return;
        try {
            await axios.delete(`http://localhost:8000/api/admin/users/${id}/`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('accessToken')}` }
            });
            setUsers(users.filter(u => u.id !== id));
        } catch (error) {
            console.error(error);
            alert('Failed to delete user');
        }
    };

    const handleDeleteProperty = async (id: number) => {
        if (!window.confirm('Delete this property?')) return;
        try {
            await propertyService.delete(id);
            setProperties(properties.filter(p => p.id !== id));
        } catch (error) {
            console.error(error);
            alert('Failed to delete property');
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 font-sans flex">

            {/* Sidebar */}
            <aside className="w-64 bg-gray-900 text-white flex flex-col">
                <div className="h-20 flex items-center px-6 border-b border-gray-800">
                    <ShieldCheck className="h-8 w-8 text-indigo-500 mr-2" />
                    <span className="text-xl font-bold">Admin Portal</span>
                </div>

                <nav className="flex-1 py-6 px-3 space-y-2">
                    <button
                        onClick={() => setActiveTab('dashboard')}
                        className={`w-full flex items-center px-4 py-3 rounded-xl transition-all ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-800'}`}
                    >
                        <LayoutDashboard className="h-5 w-5 mr-3" /> Dashboard
                    </button>
                    <button
                        onClick={() => setActiveTab('users')}
                        className={`w-full flex items-center px-4 py-3 rounded-xl transition-all ${activeTab === 'users' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-800'}`}
                    >
                        <Users className="h-5 w-5 mr-3" /> User Management
                    </button>
                    <button
                        onClick={() => setActiveTab('properties')}
                        className={`w-full flex items-center px-4 py-3 rounded-xl transition-all ${activeTab === 'properties' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-800'}`}
                    >
                        <Building className="h-5 w-5 mr-3" /> Properties
                    </button>
                </nav>

                <div className="p-4 border-t border-gray-800">
                    <button
                        onClick={() => { localStorage.clear(); navigate('/login'); }}
                        className="flex items-center w-full px-4 py-3 text-gray-400 hover:text-white hover:bg-red-900/30 rounded-xl transition-colors"
                    >
                        <LogOut className="h-5 w-5 mr-3" /> Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                <header className="bg-white shadow-sm h-16 flex items-center px-8 border-b border-gray-200 justify-between">
                    <h1 className="text-2xl font-bold text-gray-800 capitalize">{activeTab.replace('-', ' ')}</h1>
                    <div className="flex items-center space-x-2">
                        <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-sm font-medium text-gray-600">{onlineUsers.length} Online Users</span>
                    </div>
                </header>

                <div className="p-8">
                    {/* Dashboard Overview */}
                    {activeTab === 'dashboard' && (
                        <div className="space-y-8 animate-fade-in">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                                    <h3 className="text-gray-500 font-medium">Total Users</h3>
                                    <p className="text-4xl font-bold text-gray-900 mt-2">{loading ? '...' : users.length}</p>
                                </div>
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                                    <h3 className="text-gray-500 font-medium">Total Properties</h3>
                                    <p className="text-4xl font-bold text-gray-900 mt-2">{loading ? '...' : properties.length}</p>
                                </div>
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                                    <h3 className="text-gray-500 font-medium">Active Now</h3>
                                    <p className="text-4xl font-bold text-green-600 mt-2">{onlineUsers.length}</p>
                                </div>
                            </div>

                            {/* Online Users List */}
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                                <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                                    <Activity className="h-5 w-5 mr-2 text-green-500" /> Live Users
                                </h2>
                                {activeTab === 'dashboard' && onlineUsers.length === 0 ? (
                                    <p className="text-gray-500 text-sm">No users currently active.</p>
                                ) : (
                                    <div className="flex flex-wrap gap-4">
                                        {onlineUsers.map(user => (
                                            <div key={user.id} className="flex items-center space-x-2 bg-green-50 px-3 py-1.5 rounded-full border border-green-100">
                                                <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                                                <span className="text-sm font-medium text-green-800">{user.username} ({user.user_type})</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Users Management */}
                    {activeTab === 'users' && (
                        <div className="space-y-6 animate-fade-in">
                            <div className="flex justify-end">
                                <button type="button" onClick={(e) => { e.preventDefault(); e.stopPropagation(); setShowUserModal(true); }} className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium shadow-sm">
                                    <Plus className="h-5 w-5 mr-2" /> Add User
                                </button>
                            </div>
                            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {loading ? (
                                            <tr>
                                                <td colSpan={4} className="px-6 py-4 text-center text-gray-500">Loading...</td>
                                            </tr>
                                        ) : users.map(user => (
                                            <tr key={user.id}>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold mr-3">
                                                            {user.username.charAt(0).toUpperCase()}
                                                        </div>
                                                        <div>
                                                            <div className="text-sm font-medium text-gray-900">{user.username}</div>
                                                            <div className="text-sm text-gray-500">{user.email}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${user.user_type === 'admin' ? 'bg-purple-100 text-purple-800' :
                                                        user.user_type === 'landlord' ? 'bg-blue-100 text-blue-800' :
                                                            'bg-gray-100 text-gray-800'
                                                        }`}>
                                                        {user.user_type}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    {user.is_online ? (
                                                        <span className="text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded-full">Online</span>
                                                    ) : (
                                                        <span className="text-gray-400 text-xs">Offline</span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                    <button onClick={() => handleDeleteUser(user.id)} className="text-red-500 hover:text-red-700">
                                                        <Trash2 className="h-5 w-5" />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* Properties Management */}
                    {activeTab === 'properties' && (
                        <div className="space-y-6 animate-fade-in">
                            <div className="flex justify-end">
                                <button type="button" onClick={(e) => { e.preventDefault(); e.stopPropagation(); setShowPropertyModal(true); }} className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium shadow-sm">
                                    <Plus className="h-5 w-5 mr-2" /> Add Property
                                </button>
                            </div>
                            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price (KES)</th>
                                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {loading ? (
                                            <tr>
                                                <td colSpan={4} className="px-6 py-4 text-center text-gray-500">Loading...</td>
                                            </tr>
                                        ) : properties.map(property => (
                                            <tr key={property.id}>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm font-medium text-gray-900">{property.title}</div>
                                                    <div className="text-sm text-gray-500">{property.town}</div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">{property.property_type}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">{parseInt(property.price_kes).toLocaleString()}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                    <button onClick={() => handleDeleteProperty(property.id)} className="text-red-500 hover:text-red-700">
                                                        <Trash2 className="h-5 w-5" />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </main>

            {/* --- Modals --- */}

            {/* Add User Modal */}
            {showUserModal && (
                <div className="fixed inset-0 z-50 overflow-y-auto">
                    <div className="flex items-center justify-center min-h-screen px-4 pb-20 text-center sm:block sm:p-0">
                        <div
                            className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
                            onClick={() => setShowUserModal(false)}
                        />
                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                        <div
                            className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                            <form onSubmit={handleCreateUser} className="p-6">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-lg leading-6 font-medium text-gray-900">Create New User</h3>
                                    <button type="button" onClick={() => setShowUserModal(false)} className="text-gray-400 hover:text-gray-500">
                                        <X className="h-5 w-5" />
                                    </button>
                                </div>
                                <div className="space-y-4">
                                    <input className="w-full border rounded-lg px-4 py-2" placeholder="Username"
                                        value={newUser.username} onChange={e => setNewUser({ ...newUser, username: e.target.value })} required />
                                    <input className="w-full border rounded-lg px-4 py-2" placeholder="Email" type="email"
                                        value={newUser.email} onChange={e => setNewUser({ ...newUser, email: e.target.value })} required />
                                    <input className="w-full border rounded-lg px-4 py-2" placeholder="Password" type="password"
                                        value={newUser.password} onChange={e => setNewUser({ ...newUser, password: e.target.value })} required />
                                    <select className="w-full border rounded-lg px-4 py-2"
                                        value={newUser.user_type} onChange={e => setNewUser({ ...newUser, user_type: e.target.value })}>
                                        <option value="tenant">Tenant</option>
                                        <option value="landlord">Landlord</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                </div>
                                <div className="mt-6 flex justify-end space-x-3">
                                    <button type="button" onClick={() => setShowUserModal(false)} className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
                                    <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Create User</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Add Property Modal */}
            {showPropertyModal && (
                <div className="fixed inset-0 z-50 overflow-y-auto">
                    <div className="flex items-center justify-center min-h-screen px-4 pb-20 text-center sm:block sm:p-0">
                        <div
                            className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
                            onClick={() => setShowPropertyModal(false)}
                        />
                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                        <div
                            className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                            <form onSubmit={handleCreateProperty} className="p-6">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-lg leading-6 font-medium text-gray-900">Add New Property</h3>
                                    <button type="button" onClick={() => setShowPropertyModal(false)} className="text-gray-400 hover:text-gray-500">
                                        <X className="h-5 w-5" />
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    <input className="w-full border rounded-lg px-4 py-2" placeholder="Title" required name="title"
                                        value={newProperty.title} onChange={handlePropertyChange} />
                                    <textarea className="w-full border rounded-lg px-4 py-2" placeholder="Description" required rows={3} name="description"
                                        value={newProperty.description} onChange={handlePropertyChange} />
                                    <div className="grid grid-cols-2 gap-4">
                                        <input className="w-full border rounded-lg px-4 py-2" placeholder="Price (KES)" type="number" required name="price_kes"
                                            value={newProperty.price_kes} onChange={handlePropertyChange} />
                                        <input className="w-full border rounded-lg px-4 py-2" placeholder="Town" required name="town"
                                            value={newProperty.town} onChange={handlePropertyChange} />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <select className="w-full border rounded-lg px-4 py-2" name="property_type"
                                            value={newProperty.property_type} onChange={handlePropertyChange}>
                                            <option value="apartment">Apartment</option>
                                            <option value="maisonette">Maisonette</option>
                                            <option value="bungalow">Bungalow</option>
                                            <option value="office">Office</option>
                                        </select>
                                        <input className="w-full border rounded-lg px-4 py-2" placeholder="Rooms" type="number" required name="number_of_rooms"
                                            value={newProperty.number_of_rooms} onChange={handlePropertyChange} />
                                    </div>
                                </div>
                                <div className="mt-6 flex justify-end space-x-3">
                                    <button type="button" onClick={() => setShowPropertyModal(false)} className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
                                    <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Add Property</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default AdminDashboard;
