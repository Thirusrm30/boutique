import { useEffect, useState } from 'react';
import { FiSearch, FiCheckCircle, FiXCircle, FiClock, FiTruck, FiPackage } from 'react-icons/fi';
import toast from 'react-hot-toast';
import useOrderStore from '../../store/orderStore';
import './Admin.css';

const statusColors = {
    pending: 'badge-warning',
    confirmed: 'badge-info',
    shipped: 'badge-primary',
    delivered: 'badge-success',
    cancelled: 'badge-error'
};

const AdminOrders = () => {
    const { orders, fetchAllOrders, updateOrderStatus, loading } = useOrderStore();
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('');

    useEffect(() => {
        fetchAllOrders();
    }, []);

    const handleStatusChange = async (orderId, newStatus) => {
        const result = await updateOrderStatus(orderId, newStatus);
        if (result.success) toast.success(`Order marked as ${newStatus}`);
        else toast.error('Failed to update status');
    };

    const filtered = orders.filter(order => {
        const matchSearch = !searchQuery ||
            order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.userName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.userEmail?.toLowerCase().includes(searchQuery.toLowerCase());
        const matchStatus = !statusFilter || order.status === statusFilter;
        return matchSearch && matchStatus;
    });

    const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', {
        day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });

    return (
        <div>
            <div className="admin-page-header">
                <div>
                    <h1 className="page-title">Orders</h1>
                    <p className="page-subtitle">{orders.length} total orders</p>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <div className="admin-search">
                        <FiSearch className="search-icon-inner" size={16} />
                        <input className="input-field" placeholder="Search orders..." value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)} />
                    </div>
                    <select className="input-field" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
                        style={{ minWidth: '130px' }}>
                        <option value="">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </div>
            </div>

            <div className="admin-table-wrapper">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Items</th>
                            <th>Total</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.length > 0 ? filtered.map(order => (
                            <tr key={order.id}>
                                <td style={{ fontWeight: 600, fontFamily: 'monospace' }}>#{order.id.slice(-8).toUpperCase()}</td>
                                <td>
                                    <div>
                                        <p style={{ fontWeight: 500, color: 'var(--text-primary)', fontSize: '0.85rem' }}>{order.userName || 'N/A'}</p>
                                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{order.userEmail}</p>
                                    </div>
                                </td>
                                <td>{order.items?.length || 0} items</td>
                                <td style={{ fontWeight: 700, color: 'var(--accent-400)' }}>₹{order.total?.toLocaleString()}</td>
                                <td style={{ fontSize: '0.8rem' }}>{formatDate(order.createdAt)}</td>
                                <td><span className={`badge ${statusColors[order.status] || 'badge-info'}`}>{order.status}</span></td>
                                <td>
                                    <select
                                        className="input-field"
                                        value={order.status}
                                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                        style={{ padding: '0.375rem 0.5rem', fontSize: '0.78rem', minWidth: '110px' }}
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="confirmed">Confirmed</option>
                                        <option value="shipped">Shipped</option>
                                        <option value="delivered">Delivered</option>
                                        <option value="cancelled">Cancelled</option>
                                    </select>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="7" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                                    No orders found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminOrders;
