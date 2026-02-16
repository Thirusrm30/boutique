import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPackage, FiClock, FiCheckCircle, FiTruck, FiXCircle } from 'react-icons/fi';
import { motion } from 'framer-motion';
import useAuthStore from '../../store/authStore';
import useOrderStore from '../../store/orderStore';
import './Orders.css';

const statusConfig = {
    pending: { icon: FiClock, color: 'var(--warning)', label: 'Pending', badge: 'badge-warning' },
    confirmed: { icon: FiCheckCircle, color: 'var(--info)', label: 'Confirmed', badge: 'badge-info' },
    shipped: { icon: FiTruck, color: 'var(--primary-400)', label: 'Shipped', badge: 'badge-primary' },
    delivered: { icon: FiCheckCircle, color: 'var(--success)', label: 'Delivered', badge: 'badge-success' },
    cancelled: { icon: FiXCircle, color: 'var(--error)', label: 'Cancelled', badge: 'badge-error' },
};

const Orders = () => {
    const { user } = useAuthStore();
    const { userOrders, fetchUserOrders, loading } = useOrderStore();

    useEffect(() => {
        if (user?.uid) fetchUserOrders(user.uid);
    }, [user]);

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('en-IN', {
            day: 'numeric', month: 'short', year: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="orders-page">
                <div className="container">
                    <h1 className="page-title">My Orders</h1>
                    <div className="orders-list">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="skeleton" style={{ height: '120px', borderRadius: 'var(--radius-lg)' }}></div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="orders-page">
            <div className="container">
                <h1 className="page-title">My Orders</h1>
                <p className="page-subtitle">{userOrders.length} order{userOrders.length !== 1 ? 's' : ''}</p>

                {userOrders.length > 0 ? (
                    <div className="orders-list">
                        {userOrders.map((order, index) => {
                            const status = statusConfig[order.status] || statusConfig.pending;
                            const StatusIcon = status.icon;
                            return (
                                <motion.div
                                    key={order.id}
                                    className="order-card card"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <div className="order-header">
                                        <div>
                                            <p className="order-id">Order #{order.id.slice(-8).toUpperCase()}</p>
                                            <p className="order-date">{formatDate(order.createdAt)}</p>
                                        </div>
                                        <span className={`badge ${status.badge}`}>
                                            <StatusIcon size={14} /> {status.label}
                                        </span>
                                    </div>

                                    <div className="order-items-preview">
                                        {order.items?.slice(0, 3).map((item, i) => (
                                            <div key={i} className="order-item-thumb">
                                                {item.image ? (
                                                    <img src={item.image} alt={item.name} />
                                                ) : (
                                                    <FiPackage size={16} />
                                                )}
                                            </div>
                                        ))}
                                        {order.items?.length > 3 && (
                                            <div className="order-item-thumb more-items">
                                                +{order.items.length - 3}
                                            </div>
                                        )}
                                        <div className="order-items-summary">
                                            <p>{order.items?.length} item{order.items?.length > 1 ? 's' : ''}</p>
                                            <p className="order-total">₹{order.total?.toLocaleString()}</p>
                                        </div>
                                    </div>

                                    {/* Status track */}
                                    <div className="order-progress">
                                        {['pending', 'confirmed', 'shipped', 'delivered'].map((step, i) => {
                                            const stepIndex = ['pending', 'confirmed', 'shipped', 'delivered'].indexOf(order.status);
                                            const isActive = i <= stepIndex;
                                            return (
                                                <div key={step} className={`progress-step ${isActive ? 'active' : ''}`}>
                                                    <div className="progress-dot"></div>
                                                    {i < 3 && <div className="progress-line"></div>}
                                                    <span className="progress-label">{step.charAt(0).toUpperCase() + step.slice(1)}</span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="empty-state">
                        <div className="empty-icon">📦</div>
                        <h3>No orders yet</h3>
                        <p>Start shopping to see your orders here</p>
                        <Link to="/products" className="btn btn-primary">Shop Now</Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Orders;
