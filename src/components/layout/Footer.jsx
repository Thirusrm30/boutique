import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin, FiInstagram, FiTwitter, FiFacebook } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-glow"></div>
            <div className="container">
                <div className="footer-grid">
                    {/* Brand */}
                    <div className="footer-brand">
                        <Link to="/" className="footer-logo">
                            <span className="logo-icon">✦</span>
                            <span className="logo-text">Boutique</span>
                        </Link>
                        <p className="footer-desc">
                            Your premium destination for student fashion. Discover curated collections that blend style, comfort, and affordability.
                        </p>
                        <div className="footer-socials">
                            <a href="#" className="social-link"><FiInstagram size={18} /></a>
                            <a href="#" className="social-link"><FiTwitter size={18} /></a>
                            <a href="#" className="social-link"><FiFacebook size={18} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Quick Links</h4>
                        <Link to="/" className="footer-link">Home</Link>
                        <Link to="/products" className="footer-link">Shop All</Link>
                        <Link to="/products?category=Ethnic+Wear" className="footer-link">Ethnic Wear</Link>
                        <Link to="/products?category=Casual+Wear" className="footer-link">Casual Wear</Link>
                        <Link to="/products?category=Festival+Wear" className="footer-link">Festival Wear</Link>
                    </div>

                    {/* Support */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Support</h4>
                        <Link to="/profile" className="footer-link">My Account</Link>
                        <Link to="/orders" className="footer-link">Track Order</Link>
                        <Link to="/cart" className="footer-link">Shopping Cart</Link>
                        <a href="#" className="footer-link">Return Policy</a>
                        <a href="#" className="footer-link">FAQ</a>
                    </div>

                    {/* Contact */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Contact Us</h4>
                        <div className="contact-item">
                            <FiMail size={16} />
                            <span>support@boutique.com</span>
                        </div>
                        <div className="contact-item">
                            <FiPhone size={16} />
                            <span>+91 98765 43210</span>
                        </div>
                        <div className="contact-item">
                            <FiMapPin size={16} />
                            <span>Chennai, Tamil Nadu</span>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 Boutique. All rights reserved.</p>
                    <div className="footer-bottom-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
