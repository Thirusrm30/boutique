import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import toast from 'react-hot-toast';
import useAuthStore from '../../store/authStore';
import './Auth.css';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [sent, setSent] = useState(false);
    const { resetPassword, loading } = useAuthStore();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email) { toast.error('Please enter your email'); return; }
        const result = await resetPassword(email);
        if (result.success) {
            setSent(true);
            toast.success('Reset link sent to your email!');
        } else {
            toast.error(result.error || 'Failed to send reset email');
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-bg-effects">
                <div className="auth-orb auth-orb-1"></div>
                <div className="auth-orb auth-orb-2"></div>
            </div>
            <div className="auth-container animate-fade-in-up" style={{ maxWidth: '440px' }}>
                <div className="auth-header">
                    <Link to="/" className="auth-logo">
                        <span className="logo-icon">✦</span>
                        <span className="logo-text">Boutique</span>
                    </Link>
                    <h1 className="auth-title">{sent ? 'Check Your Email' : 'Reset Password'}</h1>
                    <p className="auth-subtitle">
                        {sent
                            ? `We've sent a reset link to ${email}`
                            : 'Enter your email to receive a password reset link'}
                    </p>
                </div>
                {!sent ? (
                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="input-group">
                            <label htmlFor="reset-email">Email Address</label>
                            <div className="input-with-icon">
                                <FiMail className="input-icon" size={18} />
                                <input
                                    id="reset-email" type="email" className="input-field"
                                    placeholder="your@email.com" value={email}
                                    onChange={(e) => setEmail(e.target.value)} required
                                />
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary btn-lg auth-submit" disabled={loading}>
                            {loading ? <span className="btn-spinner"></span> : <>Send Reset Link <FiArrowRight size={18} /></>}
                        </button>
                    </form>
                ) : (
                    <div className="auth-success-icon">✉️</div>
                )}
                <p className="auth-footer-text">
                    <Link to="/login" className="auth-link"><FiArrowLeft size={14} /> Back to Login</Link>
                </p>
            </div>
        </div>
    );
};

export default ForgotPassword;
