import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Plus, Building2, LogOut } from 'lucide-react';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const adminUser = JSON.parse(localStorage.getItem('adminUser') || '{}');
    const [stats, setStats] = useState({
        totalStreams: 0,
        totalColleges: 0,
        loading: true
    });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            // Fetch streams
            const streamsResponse = await fetch('http://localhost:5000/api/streams');
            const streamsData = await streamsResponse.json();

            // Fetch colleges
            const collegesResponse = await fetch('http://localhost:5000/api/colleges');
            const collegesData = await collegesResponse.json();

            setStats({
                totalStreams: streamsData.count || 0,
                totalColleges: collegesData.total || 0,
                loading: false
            });
        } catch (error) {
            console.error('Error fetching stats:', error);
            setStats(prev => ({ ...prev, loading: false }));
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        navigate('/admin/login');
    };

    const actionCards = [
        {
            title: 'Manage Streams',
            description: 'Add, edit, or delete streams and sub-streams',
            icon: BookOpen,
            count: stats.totalStreams,
            countLabel: 'Total Streams',
            bgColor: 'bg-slate-700',
            hoverColor: 'hover:bg-slate-800',
            iconBg: 'bg-slate-600',
            textColor: 'text-slate-100',
            onClick: () => navigate('/admin/streams')
        },
        {
            title: 'Add College',
            description: 'Add new colleges to the platform',
            icon: Plus,
            count: null,
            bgColor: 'bg-[#0B3C5D]',
            hoverColor: 'hover:bg-[#0a3451]',
            iconBg: 'bg-[#0d4568]',
            textColor: 'text-blue-100',
            onClick: () => navigate('/add-college')
        },
        {
            title: 'View Colleges',
            description: 'Browse and manage all colleges',
            icon: Building2,
            count: stats.totalColleges,
            countLabel: 'Total Colleges',
            bgColor: 'bg-[#F57C00]',
            hoverColor: 'hover:bg-[#E67300]',
            iconBg: 'bg-[#E67300]',
            textColor: 'text-orange-100',
            onClick: () => navigate('/admin/colleges')
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-2xl font-bold text-[#0B3C5D]">
                                Admin Dashboard
                            </h1>
                            <p className="text-sm text-gray-600">Welcome, {adminUser.username}</p>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                        >
                            <LogOut className="w-4 h-4" />
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Action Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {actionCards.map((card, index) => {
                        const Icon = card.icon;
                        return (
                            <div
                                key={index}
                                onClick={card.onClick}
                                className={`${card.bgColor} ${card.hoverColor} rounded-xl shadow-md p-6 cursor-pointer transition-all transform hover:scale-105 hover:shadow-xl`}
                            >
                                <div className="text-white">
                                    {/* Header with Icon */}
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex-1">
                                            <h3 className="text-xl font-bold mb-1">{card.title}</h3>
                                            <p className={`text-sm ${card.textColor}`}>{card.description}</p>
                                        </div>
                                        <div className={`${card.iconBg} p-3 rounded-lg`}>
                                            <Icon className="w-6 h-6" />
                                        </div>
                                    </div>

                                    {/* Count Display */}
                                    {card.count !== null && (
                                        <div className="mt-6 pt-4 border-t border-white/20">
                                            <div className="flex items-end justify-between">
                                                <div>
                                                    <p className={`text-xs ${card.textColor} mb-1`}>{card.countLabel}</p>
                                                    <p className="text-3xl font-bold">
                                                        {stats.loading ? '...' : card.count}
                                                    </p>
                                                </div>
                                                <div className="text-white/60">
                                                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Add College - No Count, Just Arrow */}
                                    {card.count === null && (
                                        <div className="mt-6 pt-4 border-t border-white/20">
                                            <div className="flex justify-end">
                                                <div className="text-white/60">
                                                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
