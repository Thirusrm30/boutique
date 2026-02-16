import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser, FiPhone, FiArrowRight } from 'react-icons/fi';
import toast from 'react-hot-toast';
import useAuthStore from '../../store/authStore';
import './Auth.css';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', password: '', confirmPassword: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const { register, loading, error, clearError } = useAuthStore();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        clearError();

        if (!formData.name || !formData.email || !formData.password) {
            toast.error('Please fill in all required fields');
            return;
        }
        if (formData.password.length < 6) {
            toast.error('Password must be at least 6 characters');
            return;
        }
        if (formData.password !== formData.confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        const result = await register(formData.email, formData.password, formData.name, formData.phone);
        if (result.success) {
            toast.success('Account created! Please verify your email.');
            navigate('/');
        } else {
            toast.error(result.error || 'Registration failed');
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-bg-effects">
                <div className="auth-orb auth-orb-1"></div>
                <div className="auth-orb auth-orb-2"></div>
                <div className="auth-orb auth-orb-3"></div>
            </div>

            <div className="auth-container animate-fade-in-up">
                <div className="auth-header">
                    <Link to="/" className="auth-logo">
                        <span className="logo-icon">✦</span>
                        <span className="logo-text">Boutique</span>
                    </Link>
                    <h1 className="auth-title">Create Account</h1>
                    <p className="auth-subtitle">Join us and discover amazing fashion</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="input-group">
                        <label htmlFor="name">Full Name *</label>
                        <div className="input-with-icon">
                            <FiUser className="input-icon" size={18} />
                            <input
                                id="name" name="name" type="text" className="input-field"
                                placeholder="Your full name" value={formData.name}
                                onChange={handleChange} required
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label htmlFor="reg-email">Email Address *</label>
                        <div className="input-with-icon">
                            <FiMail className="input-icon" size={18} />
                            <input
                                id="reg-email" name="email" type="email" className="input-field"
                                placeholder="your@email.com" value={formData.email}
                                onChange={handleChange} required
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label htmlFor="phone">Phone Number</label>
                        <div className="input-with-icon">
                            <FiPhone className="input-icon" size={18} />
                            <input
                                id="phone" name="phone" type="tel" className="input-field"
                                placeholder="+91 98765 43210" value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="input-row">
                        <div className="input-group">
                            <label htmlFor="reg-password">Password *</label>
                            <div className="input-with-icon">
                                <FiLock className="input-icon" size={18} />
                                <input
                                    id="reg-password" name="password"
                                    type={showPassword ? 'text' : 'password'} className="input-field"
                                    placeholder="Min 6 characters" value={formData.password}
                                    onChange={handleChange} required
                                />
                                <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                                </button>
                            </div>
                        </div>
                        <div className="input-group">
                            <label htmlFor="confirm-password">Confirm Password *</label>
                            <div className="input-with-icon">
                                <FiLock className="input-icon" size={18} />
                                <input
                                    id="confirm-password" name="confirmPassword"
                                    type={showPassword ? 'text' : 'password'} className="input-field"
                                    placeholder="Repeat password" value={formData.confirmPassword}
                                    onChange={handleChange} required
                                />
                            </div>
                        </div>
                    </div>

                    {error && <p className="error-text">{error}</p>}

                    <button type="submit" className="btn btn-primary btn-lg auth-submit" disabled={loading}>
                        {loading ? (
                            <span className="btn-spinner"></span>
                        ) : (
                            <>Create Account <FiArrowRight size={18} /></>
                        )}
                    </button>
                </form>

                <p className="auth-footer-text">
                    Already have an account? <Link to="/login" className="auth-link">Sign in</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
