import { Outlet, useNavigate, NavLink } from 'react-router-dom';
import { LogOut, LayoutDashboard, GraduationCap, Building2, School, BookOpen, Filter } from 'lucide-react';

const AdminLayout = () => {
    const navigate = useNavigate();
    const adminUser = JSON.parse(localStorage.getItem('adminUser') || '{}');

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        navigate('/admin/login');
    };

    const menuItems = [
        { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/admin/streams', icon: BookOpen, label: 'Streams' },
        { path: '/admin/colleges', icon: Building2, label: 'Colleges' },
        { path: '/admin/filters', icon: Filter, label: 'Filters' },
        { path: '/admin/universities', icon: School, label: 'Universities', disabled: true },
        { path: '/admin/coaching', icon: GraduationCap, label: 'Coaching Centers', disabled: true },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-[#0B3C5D] text-white flex flex-col">
                {/* Logo */}
                <div className="p-6 border-b border-[#0F4D73]">
                    <h1 className="text-2xl font-bold">
                        <span className="text-[#F57C00]">Just</span>Education
                    </h1>
                    <p className="text-sm text-blue-200 mt-1">Admin Panel</p>
                </div>

                {/* User Info */}
                <div className="p-4 border-b border-[#0F4D73]">
                    <p className="text-sm text-blue-200">Welcome,</p>
                    <p className="font-semibold">{adminUser.username || 'Admin'}</p>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4">
                    <ul className="space-y-2">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <li key={item.path}>
                                    {item.disabled ? (
                                        <div className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 cursor-not-allowed opacity-50">
                                            <Icon className="w-5 h-5" />
                                            <span className="text-sm font-medium">{item.label}</span>
                                            <span className="ml-auto text-xs bg-gray-600 px-2 py-1 rounded">Soon</span>
                                        </div>
                                    ) : (
                                        <NavLink
                                            to={item.path}
                                            className={({ isActive }) =>
                                                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                                    ? 'bg-[#F57C00] text-white'
                                                    : 'text-blue-100 hover:bg-[#0F4D73]'
                                                }`
                                            }
                                        >
                                            <Icon className="w-5 h-5" />
                                            <span className="text-sm font-medium">{item.label}</span>
                                        </NavLink>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* Logout */}
                <div className="p-4 border-t border-[#0F4D73]">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-blue-100 hover:bg-[#0F4D73] transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        <span className="text-sm font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
