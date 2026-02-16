import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiSearch, FiShoppingCart, FiUser, FiMenu, FiX, FiLogOut, FiPackage, FiHeart, FiChevronDown } from 'react-icons/fi';
import useAuthStore from '../../store/authStore';
import useCartStore from '../../store/cartStore';
import useProductStore from '../../store/productStore';
import './Navbar.css';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [searchValue, setSearchValue] = useState('');
    const searchRef = useRef(null);
    const profileRef = useRef(null);

    const { user, isAuthenticated, isAdmin, logout } = useAuthStore();
    const { getItemCount } = useCartStore();
    const { searchProducts, searchSuggestions } = useProductStore();
    const navigate = useNavigate();
    const location = useLocation();
    const itemCount = getItemCount();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMenuOpen(false);
        setSearchOpen(false);
        setProfileOpen(false);
    }, [location]);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (searchRef.current && !searchRef.current.contains(e.target)) setSearchOpen(false);
            if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearchValue(value);
        searchProducts(value);
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (searchValue.trim()) {
            navigate(`/products?search=${encodeURIComponent(searchValue)}`);
            setSearchOpen(false);
            setSearchValue('');
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
        setProfileOpen(false);
    };

    const categories = ['Ethnic Wear', 'Casual Wear', 'Festival Wear', 'Accessories', 'Footwear'];

    return (
        <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
            <div className="navbar-container container">
                {/* Logo */}
                <Link to="/" className="navbar-logo">
                    <span className="logo-icon">✦</span>
                    <span className="logo-text">Boutique</span>
                </Link>

                {/* Desktop Nav Links */}
                <div className="navbar-links">
                    <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
                    <div className="nav-dropdown">
                        <span className="nav-link">
                            Categories <FiChevronDown size={14} />
                        </span>
                        <div className="dropdown-menu">
                            {categories.map(cat => (
                                <Link
                                    key={cat}
                                    to={`/products?category=${encodeURIComponent(cat)}`}
                                    className="dropdown-item"
                                >
                                    {cat}
                                </Link>
                            ))}
                        </div>
                    </div>
                    <Link to="/products" className={`nav-link ${location.pathname === '/products' ? 'active' : ''}`}>Shop</Link>
                </div>

                {/* Actions */}
                <div className="navbar-actions">
                    {/* Search */}
                    <div className="search-wrapper" ref={searchRef}>
                        <button className="nav-action-btn" onClick={() => setSearchOpen(!searchOpen)} id="search-toggle">
                            <FiSearch size={20} />
                        </button>
                        {searchOpen && (
                            <div className="search-dropdown animate-scale-in">
                                <form onSubmit={handleSearchSubmit}>
                                    <input
                                        type="text"
                                        className="search-input"
                                        placeholder="Search products..."
                                        value={searchValue}
                                        onChange={handleSearch}
                                        autoFocus
                                    />
                                </form>
                                {searchSuggestions.length > 0 && (
                                    <div className="search-suggestions">
                                        {searchSuggestions.map(product => (
                                            <Link
                                                key={product.id}
                                                to={`/product/${product.id}`}
                                                className="search-suggestion-item"
                                                onClick={() => { setSearchOpen(false); setSearchValue(''); }}
                                            >
                                                <img src={product.images?.[0] || product.image || '/placeholder.jpg'} alt={product.name} className="suggestion-img" />
                                                <div>
                                                    <p className="suggestion-name">{product.name}</p>
                                                    <p className="suggestion-price">₹{product.price}</p>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Cart */}
                    <Link to="/cart" className="nav-action-btn cart-btn" id="cart-link">
                        <FiShoppingCart size={20} />
                        {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
                    </Link>

                    {/* Profile / Auth */}
                    {isAuthenticated ? (
                        <div className="profile-wrapper" ref={profileRef}>
                            <button className="nav-action-btn profile-btn" onClick={() => setProfileOpen(!profileOpen)} id="profile-toggle">
                                <FiUser size={20} />
                            </button>
                            {profileOpen && (
                                <div className="profile-dropdown animate-scale-in">
                                    <div className="profile-header">
                                        <div className="profile-avatar">
                                            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                                        </div>
                                        <div>
                                            <p className="profile-name">{user?.name || 'User'}</p>
                                            <p className="profile-email">{user?.email}</p>
                                        </div>
                                    </div>
                                    <div className="profile-menu">
                                        <Link to="/profile" className="profile-menu-item" onClick={() => setProfileOpen(false)}>
                                            <FiUser size={16} /> My Profile
                                        </Link>
                                        <Link to="/orders" className="profile-menu-item" onClick={() => setProfileOpen(false)}>
                                            <FiPackage size={16} /> My Orders
                                        </Link>
                                        {isAdmin && (
                                            <Link to="/admin" className="profile-menu-item admin-link" onClick={() => setProfileOpen(false)}>
                                                <FiHeart size={16} /> Admin Panel
                                            </Link>
                                        )}
                                        <button className="profile-menu-item logout-btn" onClick={handleLogout}>
                                            <FiLogOut size={16} /> Logout
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <Link to="/login" className="btn btn-primary btn-sm" id="login-link">Sign In</Link>
                    )}

                    {/* Mobile Menu Toggle */}
                    <button className="nav-action-btn mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)} id="mobile-menu-toggle">
                        {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="mobile-menu animate-fade-in">
                    <div className="mobile-menu-content">
                        <form onSubmit={handleSearchSubmit} className="mobile-search">
                            <FiSearch size={18} />
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchValue}
                                onChange={handleSearch}
                            />
                        </form>
                        <Link to="/" className="mobile-link">Home</Link>
                        <Link to="/products" className="mobile-link">Shop All</Link>
                        {categories.map(cat => (
                            <Link key={cat} to={`/products?category=${encodeURIComponent(cat)}`} className="mobile-link sub-link">
                                {cat}
                            </Link>
                        ))}
                        {isAuthenticated ? (
                            <>
                                <Link to="/profile" className="mobile-link">Profile</Link>
                                <Link to="/orders" className="mobile-link">Orders</Link>
                                {isAdmin && <Link to="/admin" className="mobile-link admin-link">Admin Panel</Link>}
                                <button className="mobile-link logout-link" onClick={handleLogout}>Logout</button>
                            </>
                        ) : (
                            <Link to="/login" className="mobile-link">Sign In</Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
