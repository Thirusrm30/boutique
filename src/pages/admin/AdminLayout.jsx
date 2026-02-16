import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { FiGrid, FiPackage, FiUsers, FiShoppingBag, FiMenu, FiX, FiArrowLeft, FiSettings } from 'react-icons/fi';
import useAuthStore from '../../store/authStore';
import './Admin.css';

const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useAuthStore();

    const menuItems = [
        { path: '/admin', icon: FiGrid, label: 'Dashboard', exact: true },
        { path: '/admin/products', icon: FiPackage, label: 'Products' },
        { path: '/admin/orders', icon: FiShoppingBag, label: 'Orders' },
        { path: '/admin/users', icon: FiUsers, label: 'Users' },
    ];

    const isActive = (path, exact) => {
        if (exact) return location.pathname === path;
        return location.pathname.startsWith(path);
    };

    return (
        <div className="admin-layout">
            {/* Sidebar */}
            <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <Link to="/admin" className="sidebar-logo">
                        <span className="logo-icon">✦</span>
                        <span>Admin Panel</span>
                    </Link>
                    <button className="sidebar-close" onClick={() => setSidebarOpen(false)}>
                        <FiX size={20} />
                    </button>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map(item => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`sidebar-link ${isActive(item.path, item.exact) ? 'active' : ''}`}
                            onClick={() => setSidebarOpen(false)}
                        >
                            <item.icon size={18} />
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <Link to="/" className="sidebar-link" onClick={() => setSidebarOpen(false)}>
                        <FiArrowLeft size={18} />
                        <span>Back to Store</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="admin-main">
                <header className="admin-header">
                    <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
                        <FiMenu size={20} />
                    </button>
                    <div className="admin-header-right">
                        <span className="admin-greeting">Hello, {user?.name || 'Admin'}</span>
                        <div className="admin-avatar">{user?.name?.charAt(0)?.toUpperCase() || 'A'}</div>
                    </div>
                </header>
                <div className="admin-content">
                    <Outlet />
                </div>
            </main>

            {/* Mobile Overlay */}
            {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>}
        </div>
    );
};

export default AdminLayout;
