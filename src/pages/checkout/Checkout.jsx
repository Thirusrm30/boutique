import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiTruck, FiCreditCard, FiMapPin, FiPlus, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import useCartStore from '../../store/cartStore';
import useAuthStore from '../../store/authStore';
import useOrderStore from '../../store/orderStore';
import './Checkout.css';

const Checkout = () => {
    const { items, clearCart, getTotal } = useCartStore();
    const { user, addAddress } = useAuthStore(); // Assuming addAddress is available here too or user needs to go to profile
    const { createOrder, loading } = useOrderStore();
    const navigate = useNavigate();

    const [step, setStep] = useState(1); // 1: Address, 2: Payment, 3: Review
    const [selectedAddressId, setSelectedAddressId] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('cod');
    const [showNewAddressForm, setShowNewAddressForm] = useState(false);

    // Address Form State
    const [newAddress, setNewAddress] = useState({
        label: 'Home',
        street: '',
        city: '',
        state: '',
        pincode: ''
    });

    const total = getTotal();
    const shipping = total > 999 ? 0 : 99;
    const grandTotal = total + shipping;

    useEffect(() => {
        if (items.length === 0) {
            navigate('/cart');
        }
        if (user?.addresses?.length > 0 && !selectedAddressId) {
            setSelectedAddressId(user.addresses[0].id);
        }
    }, [items, navigate, user, selectedAddressId]);

    const handleAddAddress = async (e) => {
        e.preventDefault();
        if (!newAddress.street || !newAddress.city || !newAddress.pincode) {
            toast.error('Please fill in required fields');
            return;
        }

        const result = await addAddress(newAddress);
        if (result.success) {
            toast.success('Address added successfully');
            setShowNewAddressForm(false);
            // Select the newly added address (assuming it's the last one or returned)
            // ideally result returns the new address id, but let's just pick the last one from updated user
            // This might require a re-fetch or waiting for store update, simplistic for now:
            setNewAddress({ label: 'Home', street: '', city: '', state: '', pincode: '' });
        } else {
            toast.error('Failed to add address');
        }
    };

    const handlePlaceOrder = async () => {
        if (!selectedAddressId) {
            toast.error('Please select a delivery address');
            return;
        }

        const address = user.addresses.find(a => a.id === selectedAddressId);

        const orderData = {
            userId: user.uid,
            userName: user.name || user.email,
            userEmail: user.email,
            items: items.map(item => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                size: item.size || '',
                color: item.color || '',
                image: item.image
            })),
            subtotal: total,
            shipping,
            total: grandTotal,
            shippingAddress: address,
            paymentMethod,
            status: 'pending',
            createdAt: new Date().toISOString()
        };

        const result = await createOrder(orderData);

        if (result.success) {
            clearCart();
            toast.success('Order placed successfully! 🎉');
            navigate('/orders'); // Or a dedicated success page
        } else {
            toast.error(result.error || 'Failed to place order');
        }
    };

    return (
        <div className="checkout-page">
            <div className="container">
                <h1 className="page-title">Checkout</h1>

                <div className="checkout-grid">
                    {/* Left Column: Steps */}
                    <div className="checkout-steps">

                        {/* Step 1: Address */}
                        <div className={`checkout-step-card ${step === 1 ? 'active' : ''}`}>
                            <div className="step-header" onClick={() => setStep(1)}>
                                <div className={`step-number ${step >= 1 ? 'completed' : ''}`}>
                                    {step > 1 ? <FiCheckCircle /> : '1'}
                                </div>
                                <h3>Delivery Address</h3>
                            </div>

                            <AnimatePresence>
                                {step === 1 && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="step-content"
                                    >
                                        {user?.addresses?.length > 0 ? (
                                            <div className="address-list">
                                                {user.addresses.map(addr => (
                                                    <div
                                                        key={addr.id}
                                                        className={`address-option ${selectedAddressId === addr.id ? 'selected' : ''}`}
                                                        onClick={() => setSelectedAddressId(addr.id)}
                                                    >
                                                        <div className="address-radio">
                                                            <div className="radio-circle"></div>
                                                        </div>
                                                        <div className="address-details">
                                                            <span className="badge badge-sm">{addr.label}</span>
                                                            <p>{addr.street}</p>
                                                            <p>{addr.city}, {addr.state} - {addr.pincode}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="no-data">No saved addresses found.</p>
                                        )}

                                        <button
                                            className="btn btn-ghost btn-sm add-address-btn"
                                            onClick={() => setShowNewAddressForm(!showNewAddressForm)}
                                        >
                                            <FiPlus /> Add New Address
                                        </button>

                                        {showNewAddressForm && (
                                            <form onSubmit={handleAddAddress} className="new-address-form animate-fade-in">
                                                <div className="form-group">
                                                    <input
                                                        placeholder="Street Address"
                                                        className="input-field"
                                                        value={newAddress.street}
                                                        onChange={e => setNewAddress({ ...newAddress, street: e.target.value })}
                                                    />
                                                </div>
                                                <div className="form-row">
                                                    <input
                                                        placeholder="City"
                                                        className="input-field"
                                                        value={newAddress.city}
                                                        onChange={e => setNewAddress({ ...newAddress, city: e.target.value })}
                                                    />
                                                    <input
                                                        placeholder="Pincode"
                                                        className="input-field"
                                                        value={newAddress.pincode}
                                                        onChange={e => setNewAddress({ ...newAddress, pincode: e.target.value })}
                                                    />
                                                </div>
                                                <div className="form-row">
                                                    <input
                                                        placeholder="State"
                                                        className="input-field"
                                                        value={newAddress.state}
                                                        onChange={e => setNewAddress({ ...newAddress, state: e.target.value })}
                                                    />
                                                    <select
                                                        className="input-field"
                                                        value={newAddress.label}
                                                        onChange={e => setNewAddress({ ...newAddress, label: e.target.value })}
                                                    >
                                                        <option value="Home">Home</option>
                                                        <option value="Work">Work</option>
                                                        <option value="Other">Other</option>
                                                    </select>
                                                </div>
                                                <button type="submit" className="btn btn-primary btn-sm">Save Address</button>
                                            </form>
                                        )}

                                        <div className="step-actions">
                                            <button
                                                className="btn btn-primary"
                                                onClick={() => {
                                                    if (selectedAddressId) setStep(2);
                                                    else toast.error('Please select an address');
                                                }}
                                            >
                                                Continue to Payment
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Step 2: Payment */}
                        <div className={`checkout-step-card ${step === 2 ? 'active' : ''}`}>
                            <div className="step-header" onClick={() => step > 2 && setStep(2)}>
                                <div className={`step-number ${step >= 2 ? 'completed' : ''}`}>
                                    {step > 2 ? <FiCheckCircle /> : '2'}
                                </div>
                                <h3>Payment Method</h3>
                            </div>

                            <AnimatePresence>
                                {step === 2 && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="step-content"
                                    >
                                        <div className="payment-options">
                                            <div
                                                className={`payment-option ${paymentMethod === 'cod' ? 'selected' : ''}`}
                                                onClick={() => setPaymentMethod('cod')}
                                            >
                                                <div className="payment-icon"><FiTruck size={24} /></div>
                                                <div className="payment-info">
                                                    <h4>Cash on Delivery</h4>
                                                    <p>Pay when your order arrives</p>
                                                </div>
                                                <div className="radio-circle"></div>
                                            </div>

                                            <div className="payment-option disabled">
                                                <div className="payment-icon"><FiCreditCard size={24} /></div>
                                                <div className="payment-info">
                                                    <h4>Online Payment</h4>
                                                    <p>Credit/Debit Card, UPI (Coming Soon)</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="step-actions">
                                            <button className="btn btn-ghost" onClick={() => setStep(1)}>Back</button>
                                            <button className="btn btn-primary" onClick={() => setStep(3)}>Review Order</button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Step 3: Review */}
                        <div className={`checkout-step-card ${step === 3 ? 'active' : ''}`}>
                            <div className="step-header">
                                <div className={`step-number ${step >= 3 ? 'completed' : ''}`}>3</div>
                                <h3>Review & Place Order</h3>
                            </div>

                            <AnimatePresence>
                                {step === 3 && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="step-content"
                                    >
                                        <div className="review-items">
                                            {items.map(item => (
                                                <div key={`${item.id}-${item.size}`} className="review-item">
                                                    <div className="review-img">
                                                        <img src={item.image} alt={item.name} />
                                                        <span className="review-qty">{item.quantity}</span>
                                                    </div>
                                                    <div className="review-details">
                                                        <p className="review-name">{item.name}</p>
                                                        <p className="review-meta">{item.size} / {item.color}</p>
                                                    </div>
                                                    <p className="review-price">₹{(item.price * item.quantity).toLocaleString()}</p>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="step-actions">
                                            <button className="btn btn-ghost" onClick={() => setStep(2)}>Back</button>
                                            <button
                                                className="btn btn-primary btn-lg place-order-btn"
                                                onClick={handlePlaceOrder}
                                                disabled={loading}
                                            >
                                                {loading ? <span className="btn-spinner"></span> : `Pay ₹${grandTotal.toLocaleString()}`}
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                    </div>

                    {/* Right Column: Order Summary (Sticky) */}
                    <div className="checkout-sidebar">
                        <div className="cart-summary card sticky-summary">
                            <h3 className="summary-title">Order Summary</h3>
                            <div className="summary-rows">
                                <div className="summary-row">
                                    <span>Subtotal ({items.length} items)</span>
                                    <span>₹{total.toLocaleString()}</span>
                                </div>
                                <div className="summary-row">
                                    <span>Shipping</span>
                                    <span className={shipping === 0 ? 'free-shipping' : ''}>
                                        {shipping === 0 ? 'FREE' : `₹${shipping}`}
                                    </span>
                                </div>
                                <div className="summary-divider"></div>
                                <div className="summary-row total-row">
                                    <span>Total Amount</span>
                                    <span>₹{grandTotal.toLocaleString()}</span>
                                </div>
                            </div>

                            <div className="secure-badge">
                                <FiCheckCircle size={16} /> Secure Checkout
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
