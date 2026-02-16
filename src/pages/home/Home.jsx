import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiShoppingBag, FiTruck, FiShield, FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { motion } from 'framer-motion';
import useProductStore from '../../store/productStore';
import ProductCard from '../../components/products/ProductCard';
import './Home.css';

const bannerSlides = [
    {
        id: 1,
        title: 'New Season\nCollection',
        subtitle: 'Discover the latest trends in ethnic and casual wear designed for students',
        cta: 'Shop Now',
        link: '/products',
        gradient: 'linear-gradient(135deg, rgba(139,77,255,0.3), rgba(109,30,227,0.5))',
        accent: 'var(--primary-400)'
    },
    {
        id: 2,
        title: 'Festival\nSpecials',
        subtitle: 'Celebrate in style with our curated festival collection at student-friendly prices',
        cta: 'Explore',
        link: '/products?category=Festival+Wear',
        gradient: 'linear-gradient(135deg, rgba(245,158,11,0.3), rgba(217,119,6,0.5))',
        accent: 'var(--accent-400)'
    },
    {
        id: 3,
        title: 'Casual\nEssentials',
        subtitle: 'Everyday comfort meets trendy style — perfect for campus life',
        cta: 'Discover',
        link: '/products?category=Casual+Wear',
        gradient: 'linear-gradient(135deg, rgba(16,185,129,0.3), rgba(5,150,105,0.5))',
        accent: '#10b981'
    }
];

const categories = [
    { name: 'Ethnic Wear', icon: '🪔', desc: 'Traditional meets modern', color: 'rgba(139,77,255,0.15)' },
    { name: 'Casual Wear', icon: '👕', desc: 'Everyday essentials', color: 'rgba(16,185,129,0.15)' },
    { name: 'Festival Wear', icon: '🎉', desc: 'Celebration ready', color: 'rgba(245,158,11,0.15)' },
    { name: 'Accessories', icon: '💎', desc: 'Complete your look', color: 'rgba(59,130,246,0.15)' },
    { name: 'Footwear', icon: '👟', desc: 'Step in style', color: 'rgba(239,68,68,0.15)' },
];

const Home = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const { featuredProducts, fetchFeaturedProducts, fetchProducts, products, loading } = useProductStore();
    const slideInterval = useRef(null);

    useEffect(() => {
        fetchFeaturedProducts();
        fetchProducts({ sortBy: 'newest' });
    }, []);

    useEffect(() => {
        slideInterval.current = setInterval(() => {
            setCurrentSlide(prev => (prev + 1) % bannerSlides.length);
        }, 5000);
        return () => clearInterval(slideInterval.current);
    }, []);

    const goToSlide = (index) => {
        setCurrentSlide(index);
        clearInterval(slideInterval.current);
        slideInterval.current = setInterval(() => {
            setCurrentSlide(prev => (prev + 1) % bannerSlides.length);
        }, 5000);
    };

    const nextSlide = () => goToSlide((currentSlide + 1) % bannerSlides.length);
    const prevSlide = () => goToSlide((currentSlide - 1 + bannerSlides.length) % bannerSlides.length);

    const displayProducts = featuredProducts.length > 0 ? featuredProducts : products.slice(0, 8);

    return (
        <div className="home-page">
            {/* Hero Banner */}
            <section className="hero-section">
                <div className="hero-slider">
                    {bannerSlides.map((slide, index) => (
                        <div
                            key={slide.id}
                            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
                            style={{ background: slide.gradient }}
                        >
                            <div className="container hero-content">
                                <motion.div
                                    className="hero-text"
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={index === currentSlide ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                                    transition={{ duration: 0.6, delay: 0.2 }}
                                >
                                    <h1 className="hero-title" style={{ '--accent': slide.accent }}>
                                        {slide.title}
                                    </h1>
                                    <p className="hero-subtitle">{slide.subtitle}</p>
                                    <Link to={slide.link} className="btn btn-primary btn-lg hero-cta">
                                        {slide.cta} <FiArrowRight size={20} />
                                    </Link>
                                </motion.div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="hero-controls">
                    <button className="hero-arrow" onClick={prevSlide}><FiChevronLeft size={24} /></button>
                    <div className="hero-dots">
                        {bannerSlides.map((_, i) => (
                            <button
                                key={i}
                                className={`hero-dot ${i === currentSlide ? 'active' : ''}`}
                                onClick={() => goToSlide(i)}
                            />
                        ))}
                    </div>
                    <button className="hero-arrow" onClick={nextSlide}><FiChevronRight size={24} /></button>
                </div>
            </section>

            {/* Features Strip */}
            <section className="features-strip">
                <div className="container">
                    <div className="features-grid">
                        <div className="feature-item">
                            <div className="feature-icon"><FiTruck size={24} /></div>
                            <div>
                                <h4>Free Shipping</h4>
                                <p>On orders above ₹999</p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon"><FiShield size={24} /></div>
                            <div>
                                <h4>Secure Payment</h4>
                                <p>100% protected</p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon"><FiStar size={24} /></div>
                            <div>
                                <h4>Premium Quality</h4>
                                <p>Handpicked products</p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon"><FiShoppingBag size={24} /></div>
                            <div>
                                <h4>Easy Returns</h4>
                                <p>7-day return policy</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="section categories-section">
                <div className="container">
                    <div className="section-header">
                        <div>
                            <h2 className="section-title">Shop by Category</h2>
                            <p className="section-subtitle">Find exactly what you're looking for</p>
                        </div>
                    </div>
                    <div className="categories-grid">
                        {categories.map((cat, index) => (
                            <motion.div
                                key={cat.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <Link
                                    to={`/products?category=${encodeURIComponent(cat.name)}`}
                                    className="category-card"
                                    style={{ '--cat-color': cat.color }}
                                >
                                    <div className="category-icon" style={{ background: cat.color }}>
                                        <span>{cat.icon}</span>
                                    </div>
                                    <h3 className="category-name">{cat.name}</h3>
                                    <p className="category-desc">{cat.desc}</p>
                                    <span className="category-arrow"><FiArrowRight size={16} /></span>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="section featured-section">
                <div className="container">
                    <div className="section-header">
                        <div>
                            <h2 className="section-title">Featured Products</h2>
                            <p className="section-subtitle">Handpicked styles just for you</p>
                        </div>
                        <Link to="/products" className="btn btn-secondary">
                            View All <FiArrowRight size={16} />
                        </Link>
                    </div>
                    {loading ? (
                        <div className="products-grid">
                            {[...Array(4)].map((_, i) => (
                                <div key={i} className="skeleton" style={{ height: '350px', borderRadius: 'var(--radius-lg)' }}></div>
                            ))}
                        </div>
                    ) : displayProducts.length > 0 ? (
                        <div className="products-grid">
                            {displayProducts.map((product, index) => (
                                <motion.div
                                    key={product.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    viewport={{ once: true }}
                                >
                                    <ProductCard product={product} />
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <p>No products available yet. Add some from the admin panel!</p>
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Banner */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-card">
                        <div className="cta-content">
                            <h2 className="cta-title">Student Special Offer</h2>
                            <p className="cta-text">Get 20% off on your first order with code <strong>STUDENT20</strong></p>
                            <Link to="/products" className="btn btn-accent btn-lg">
                                Shop Now <FiArrowRight size={18} />
                            </Link>
                        </div>
                        <div className="cta-decoration">
                            <div className="cta-circle cta-circle-1"></div>
                            <div className="cta-circle cta-circle-2"></div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
