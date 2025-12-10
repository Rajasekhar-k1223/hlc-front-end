import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Calendar, MessageSquare, FileText, Settings, LogOut, Activity } from 'lucide-react';
import clsx from 'clsx';

const SidebarItem = ({ icon: Icon, label, to, active }: { icon: any, label: string, to: string, active: boolean }) => (
    <Link
        to={to}
        className={clsx(
            "flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group",
            active
                ? "bg-primary-50 text-primary-600"
                : "text-slate-600 hover:bg-slate-50 hover:text-primary-600"
        )}
    >
        <Icon className={clsx("w-5 h-5", active ? "text-primary-600" : "text-slate-400 group-hover:text-primary-600")} />
        <span className="font-medium">{label}</span>
    </Link>
);

export const DashboardLayout = () => {
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-slate-200 shadow-sm flex flex-col z-20">
                <div className="p-6 flex items-center space-x-3">
                    <div className="bg-primary-600 p-2 rounded-lg">
                        <Activity className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xl font-bold text-slate-800 tracking-tight">HealthOne</span>
                </div>

                <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
                    <div className="mb-6">
                        <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Main</p>
                        <SidebarItem icon={LayoutDashboard} label="Dashboard" to="/" active={isActive('/')} />
                        <SidebarItem icon={Users} label="Patients" to="/patients" active={isActive('/patients')} />
                        <SidebarItem icon={Calendar} label="Schedule" to="/schedule" active={isActive('/schedule')} />
                    </div>

                    <div>
                        <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Communication</p>
                        <SidebarItem icon={MessageSquare} label="Messages" to="/messages" active={isActive('/messages')} />
                        <SidebarItem icon={FileText} label="Reports" to="/reports" active={isActive('/reports')} />
                    </div>
                </nav>

                <div className="p-4 border-t border-slate-100">
                    <SidebarItem icon={Settings} label="Settings" to="/settings" active={isActive('/settings')} />
                    <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors mt-1">
                        <LogOut className="w-5 h-5" />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden relative">
                {/* Top Header */}
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm z-10">
                    <h2 className="text-lg font-semibold text-slate-800">
                        {location.pathname === '/' ? 'Dashboard' : location.pathname.split('/')[1].charAt(0).toUpperCase() + location.pathname.split('/')[1].slice(1)}
                    </h2>
                    <div className="flex items-center space-x-4">
                        <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold">
                            DR
                        </div>
                        <span className="text-sm font-medium text-slate-700">Dr. Rajasekhar</span>
                    </div>
                </header>

                {/* Page Content */}
                <div className="flex-1 overflow-auto p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};
