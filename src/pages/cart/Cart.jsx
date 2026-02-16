import { Link, useNavigate } from 'react-router-dom';
import { FiTrash2, FiMinus, FiPlus, FiArrowLeft, FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import useCartStore from '../../store/cartStore';
import useAuthStore from '../../store/authStore';
import useOrderStore from '../../store/orderStore';
import './Cart.css';

const Cart = () => {
    const { items, updateQuantity, removeFromCart, clearCart, getTotal } = useCartStore();
    const { isAuthenticated, user } = useAuthStore();
    const { loading } = useOrderStore();
    const navigate = useNavigate();
    const total = getTotal();
    const shipping = total > 999 ? 0 : 99;
    const grandTotal = total + shipping;

    const handleCheckout = () => {
        if (!isAuthenticated) {
            toast.error('Please sign in to checkout');
            navigate('/login');
            return;
        }
        navigate('/checkout');
    };

    if (items.length === 0) {
        return (
            <div className="cart-page">
                <div className="container">
                    <div className="cart-empty">
                        <div className="cart-empty-icon">
                            <FiShoppingBag size={64} />
                        </div>
                        <h2>Your Cart is Empty</h2>
                        <p>Looks like you haven't added anything to your cart yet</p>
                        <Link to="/products" className="btn btn-primary btn-lg">
                            Start Shopping <FiArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <div className="container">
                <div className="cart-header">
                    <button onClick={() => navigate(-1)} className="btn btn-ghost btn-sm">
                        <FiArrowLeft size={16} /> Continue Shopping
                    </button>
                    <h1 className="page-title">Shopping Cart</h1>
                    <p className="page-subtitle">{items.length} item{items.length > 1 ? 's' : ''}</p>
                </div>

                <div className="cart-layout">
                    {/* Items */}
                    <div className="cart-items">
                        <AnimatePresence>
                            {items.map(item => (
                                <motion.div
                                    key={`${item.id}-${item.size}-${item.color}`}
                                    className="cart-item card"
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, x: -100 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="cart-item-image">
                                        {item.image ? (
                                            <img src={item.image} alt={item.name} />
                                        ) : (
                                            <div className="cart-item-placeholder"><FiShoppingBag size={24} /></div>
                                        )}
                                    </div>
                                    <div className="cart-item-details">
                                        <Link to={`/product/${item.id}`} className="cart-item-name">{item.name}</Link>
                                        {(item.size || item.color) && (
                                            <p className="cart-item-variants">
                                                {item.size && <span>Size: {item.size}</span>}
                                                {item.color && <span>Color: {item.color}</span>}
                                            </p>
                                        )}
                                        <p className="cart-item-price">₹{item.price?.toLocaleString()}</p>
                                    </div>
                                    <div className="cart-item-controls">
                                        <div className="cart-qty">
                                            <button
                                                className="qty-btn"
                                                onClick={() => updateQuantity(item.id, item.quantity - 1, item.size, item.color)}
                                            >
                                                <FiMinus size={14} />
                                            </button>
                                            <span className="qty-value">{item.quantity}</span>
                                            <button
                                                className="qty-btn"
                                                onClick={() => updateQuantity(item.id, item.quantity + 1, item.size, item.color)}
                                            >
                                                <FiPlus size={14} />
                                            </button>
                                        </div>
                                        <p className="cart-item-total">₹{(item.price * item.quantity)?.toLocaleString()}</p>
                                        <button
                                            className="cart-remove-btn"
                                            onClick={() => {
                                                removeFromCart(item.id, item.size, item.color);
                                                toast.success('Item removed');
                                            }}
                                        >
                                            <FiTrash2 size={16} />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Summary */}
                    <div className="cart-summary card">
                        <h3 className="summary-title">Order Summary</h3>
                        <div className="summary-rows">
                            <div className="summary-row">
                                <span>Subtotal</span>
                                <span>₹{total.toLocaleString()}</span>
                            </div>
                            <div className="summary-row">
                                <span>Shipping</span>
                                <span className={shipping === 0 ? 'free-shipping' : ''}>
                                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                                </span>
                            </div>
                            {shipping > 0 && (
                                <p className="shipping-note">
                                    Add ₹{(999 - total).toLocaleString()} more for free shipping
                                </p>
                            )}
                            <div className="summary-divider"></div>
                            <div className="summary-row total-row">
                                <span>Total</span>
                                <span>₹{grandTotal.toLocaleString()}</span>
                            </div>
                        </div>
                        <button
                            className="btn btn-primary btn-lg checkout-btn"
                            onClick={handleCheckout}
                            disabled={loading}
                        >
                            {loading ? <span className="btn-spinner"></span> : 'Proceed to Checkout'}
                        </button>
                        <div className="summary-features">
                            <span>🔒 Secure Checkout</span>
                            <span>📦 Free returns</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
