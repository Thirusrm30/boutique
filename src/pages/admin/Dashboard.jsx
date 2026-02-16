import { useEffect, useState } from 'react';
import { FiDollarSign, FiPackage, FiUsers, FiShoppingBag, FiAlertTriangle, FiTrendingUp } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { motion } from 'framer-motion';
import './Admin.css';

const CHART_COLORS = ['#8b4dff', '#ffb81c', '#10b981', '#3b82f6', '#ef4444'];

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalSales: 0, totalOrders: 0, totalUsers: 0, totalProducts: 0
    });
    const [recentOrders, setRecentOrders] = useState([]);
    const [lowStockProducts, setLowStockProducts] = useState([]);
    const [salesData, setSalesData] = useState([]);
    const [categoryData, setCategoryData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            // Mock Data for Dashboard (since we replaced stores with mock data, let's use direct mock data here or better, use store methods if they existed for analytics.
            // For now, let's just simulate data since we don't have a dedicated analytics store and we removed firebase access from stores).

            // Simulating fetch
            await new Promise(r => setTimeout(r, 1000));

            const totalSales = 125000;
            const totalOrders = 45;
            const totalUsers = 120;
            const totalProducts = 24;

            setStats({
                totalSales,
                totalOrders,
                totalUsers,
                totalProducts
            });

            // Mock Recent Orders
            setRecentOrders([
                { id: '1001', userName: 'Alice', createdAt: new Date().toISOString(), total: 2499, status: 'delivered' },
                { id: '1002', userName: 'Bob', createdAt: new Date(Date.now() - 86400000).toISOString(), total: 1299, status: 'pending' },
                { id: '1003', userName: 'Charlie', createdAt: new Date(Date.now() - 172800000).toISOString(), total: 4500, status: 'shipped' }
            ]);

            setLowStockProducts([
                { id: 'p1', name: 'Silk Saree', category: 'Ethnic', stock: 2, images: [] },
                { id: 'p2', name: 'Cotton Kurta', category: 'Casual', stock: 5, images: [] }
            ]);

            setSalesData([
                { name: 'Jan', sales: 4000 },
                { name: 'Feb', sales: 3000 },
                { name: 'Mar', sales: 2000 },
                { name: 'Apr', sales: 2780 },
                { name: 'May', sales: 1890 },
                { name: 'Jun', sales: 2390 },
            ]);

            setCategoryData([
                { name: 'Ethnic', value: 400 },
                { name: 'Casual', value: 300 },
                { name: 'Western', value: 300 },
                { name: 'Accessories', value: 200 },
            ]);

        } catch (error) {
            console.error('Dashboard error:', error);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

    if (loading) {
        return (
            <div>
                <h1 className="page-title">Dashboard</h1>
                <div className="admin-stats-grid">
                    {[...Array(4)].map((_, i) => <div key={i} className="skeleton" style={{ height: '100px' }}></div>)}
                </div>
            </div>
        );
    }

    return (
        <div>
            <h1 className="page-title" style={{ marginBottom: '0.25rem' }}>Dashboard</h1>
            <p className="page-subtitle" style={{ marginBottom: '2rem' }}>Welcome back! Here's your store overview.</p>

            {/* Stats */}
            <div className="admin-stats-grid">
                {[
                    { icon: FiDollarSign, label: 'Total Revenue', value: `₹${stats.totalSales.toLocaleString()}`, color: 'rgba(16,185,129,0.15)', iconColor: '#10b981' },
                    { icon: FiShoppingBag, label: 'Total Orders', value: stats.totalOrders, color: 'rgba(139,77,255,0.15)', iconColor: '#8b4dff' },
                    { icon: FiUsers, label: 'Total Users', value: stats.totalUsers, color: 'rgba(59,130,246,0.15)', iconColor: '#3b82f6' },
                    { icon: FiPackage, label: 'Total Products', value: stats.totalProducts, color: 'rgba(245,158,11,0.15)', iconColor: '#ffb81c' },
                ].map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        className="admin-stat-card"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <div className="stat-icon" style={{ background: stat.color, color: stat.iconColor }}>
                            <stat.icon size={24} />
                        </div>
                        <div className="stat-info">
                            <h4>{stat.label}</h4>
                            <p>{stat.value}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Charts */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: 600 }}>
                        <FiTrendingUp size={16} style={{ marginRight: '0.5rem' }} /> Sales Overview
                    </h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={salesData.length > 0 ? salesData : [{ name: 'No data', sales: 0 }]}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                            <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} />
                            <YAxis stroke="var(--text-muted)" fontSize={12} />
                            <Tooltip
                                contentStyle={{
                                    background: 'var(--bg-elevated)',
                                    border: '1px solid var(--border-subtle)',
                                    borderRadius: '8px',
                                    color: 'var(--text-primary)'
                                }}
                            />
                            <Bar dataKey="sales" fill="#8b4dff" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: 600 }}>Products by Category</h3>
                    {categoryData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={280}>
                            <PieChart>
                                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={5} dataKey="value">
                                    {categoryData.map((_, i) => (
                                        <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        background: 'var(--bg-elevated)',
                                        border: '1px solid var(--border-subtle)',
                                        borderRadius: '8px',
                                        color: 'var(--text-primary)'
                                    }}
                                />
                                <Legend iconSize={10} wrapperStyle={{ fontSize: '12px' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="empty-state" style={{ padding: '3rem 1rem' }}><p>No product data yet</p></div>
                    )}
                </div>
            </div>

            {/* Recent Orders & Low Stock */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div className="card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: 600 }}>
                        <FiShoppingBag size={16} style={{ marginRight: '0.5rem' }} /> Recent Orders
                    </h3>
                    {recentOrders.length > 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {recentOrders.map(order => (
                                <div key={order.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)' }}>
                                    <div>
                                        <p style={{ fontSize: '0.85rem', fontWeight: 600 - 0 }}>#{order.id.slice(-6).toUpperCase()}</p>
                                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{order.userName || 'User'} · {formatDate(order.createdAt)}</p>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <p style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--accent-400)' }}>₹{order.total?.toLocaleString()}</p>
                                        <span className={`badge badge-${order.status === 'delivered' ? 'success' : order.status === 'pending' ? 'warning' : 'info'}`} style={{ fontSize: '0.65rem' }}>
                                            {order.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="no-data">No orders yet</div>
                    )}
                </div>

                <div className="card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: 600 }}>
                        <FiAlertTriangle size={16} style={{ marginRight: '0.5rem', color: 'var(--warning)' }} /> Low Stock Alerts
                    </h3>
                    {lowStockProducts.length > 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {lowStockProducts.map(product => (
                                <div key={product.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        {product.images?.[0] ? (
                                            <img src={product.images[0]} alt="" style={{ width: '36px', height: '36px', borderRadius: '6px', objectFit: 'cover' }} />
                                        ) : null}
                                        <div>
                                            <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{product.name}</p>
                                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{product.category}</p>
                                        </div>
                                    </div>
                                    <span className={`badge ${product.stock === 0 ? 'badge-error' : 'badge-warning'}`}>
                                        {product.stock === 0 ? 'Out of Stock' : `${product.stock} left`}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="no-data">All products well stocked ✓</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
