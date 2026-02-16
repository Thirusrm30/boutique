import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiMinus, FiPlus, FiArrowLeft, FiStar, FiTruck, FiShield, FiRefreshCw } from 'react-icons/fi';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import useProductStore from '../../store/productStore';
import useCartStore from '../../store/cartStore';
import './ProductDetail.css';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { currentProduct, fetchProductById, loading, clearCurrentProduct } = useProductStore();
    const { addToCart } = useCartStore();

    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [selectedSize, setSelectedSize] = useState('');
    const [selectedColor, setSelectedColor] = useState('');

    useEffect(() => {
        fetchProductById(id);
        return () => clearCurrentProduct();
    }, [id]);

    const handleAddToCart = () => {
        if (!currentProduct) return;
        if (currentProduct.sizes?.length > 0 && !selectedSize) {
            toast.error('Please select a size');
            return;
        }
        addToCart(currentProduct, quantity, selectedSize, selectedColor);
        toast.success('Added to cart!');
    };

    const handleBuyNow = () => {
        handleAddToCart();
        navigate('/cart');
    };

    if (loading) {
        return (
            <div className="product-detail-page">
                <div className="container">
                    <div className="pd-grid">
                        <div className="skeleton" style={{ height: '500px' }}></div>
                        <div>
                            <div className="skeleton" style={{ height: '40px', width: '60%', marginBottom: '1rem' }}></div>
                            <div className="skeleton" style={{ height: '20px', width: '40%', marginBottom: '1rem' }}></div>
                            <div className="skeleton" style={{ height: '120px', marginBottom: '1rem' }}></div>
                            <div className="skeleton" style={{ height: '48px', width: '50%' }}></div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!currentProduct) {
        return (
            <div className="product-detail-page">
                <div className="container">
                    <div className="empty-state">
                        <h3>Product not found</h3>
                        <Link to="/products" className="btn btn-primary">Browse Products</Link>
                    </div>
                </div>
            </div>
        );
    }

    const images = currentProduct.images || (currentProduct.image ? [currentProduct.image] : []);
    const hasDiscount = currentProduct.originalPrice && currentProduct.originalPrice > currentProduct.price;

    return (
        <div className="product-detail-page">
            <div className="container">
                {/* Breadcrumb */}
                <div className="pd-breadcrumb">
                    <button onClick={() => navigate(-1)} className="btn btn-ghost btn-sm">
                        <FiArrowLeft size={16} /> Back
                    </button>
                    <div className="breadcrumb-trail">
                        <Link to="/">Home</Link>
                        <span>/</span>
                        <Link to="/products">Products</Link>
                        <span>/</span>
                        <span className="current">{currentProduct.name}</span>
                    </div>
                </div>

                <div className="pd-grid">
                    {/* Images */}
                    <motion.div
                        className="pd-gallery"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        <div className="pd-main-image">
                            {images.length > 0 ? (
                                <img src={images[selectedImage]} alt={currentProduct.name} />
                            ) : (
                                <div className="product-card-placeholder"><FiShoppingCart size={48} /></div>
                            )}
                            {hasDiscount && (
                                <span className="badge badge-error pd-discount-badge">
                                    -{Math.round(((currentProduct.originalPrice - currentProduct.price) / currentProduct.originalPrice) * 100)}% OFF
                                </span>
                            )}
                        </div>
                        {images.length > 1 && (
                            <div className="pd-thumbnails">
                                {images.map((img, i) => (
                                    <button
                                        key={i}
                                        className={`pd-thumb ${selectedImage === i ? 'active' : ''}`}
                                        onClick={() => setSelectedImage(i)}
                                    >
                                        <img src={img} alt={`${currentProduct.name} ${i + 1}`} />
                                    </button>
                                ))}
                            </div>
                        )}
                    </motion.div>

                    {/* Details */}
                    <motion.div
                        className="pd-info"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                    >
                        <span className="pd-category">{currentProduct.category}</span>
                        <h1 className="pd-name">{currentProduct.name}</h1>

                        {currentProduct.rating && (
                            <div className="pd-rating">
                                <div className="stars">
                                    {[...Array(5)].map((_, i) => (
                                        <FiStar
                                            key={i}
                                            size={16}
                                            fill={i < Math.floor(currentProduct.rating) ? 'var(--accent-400)' : 'transparent'}
                                            stroke="var(--accent-400)"
                                        />
                                    ))}
                                </div>
                                <span>{currentProduct.rating}</span>
                                {currentProduct.reviewCount && <span className="review-count">({currentProduct.reviewCount} reviews)</span>}
                            </div>
                        )}

                        <div className="pd-price">
                            <span className="pd-current-price">₹{currentProduct.price?.toLocaleString()}</span>
                            {hasDiscount && (
                                <>
                                    <span className="pd-original-price">₹{currentProduct.originalPrice?.toLocaleString()}</span>
                                    <span className="pd-savings">
                                        You save ₹{(currentProduct.originalPrice - currentProduct.price)?.toLocaleString()}
                                    </span>
                                </>
                            )}
                        </div>

                        <p className="pd-description">{currentProduct.description}</p>

                        {/* Size Selection */}
                        {currentProduct.sizes?.length > 0 && (
                            <div className="pd-option">
                                <h4 className="pd-option-label">Size</h4>
                                <div className="pd-options-grid">
                                    {currentProduct.sizes.map(size => (
                                        <button
                                            key={size}
                                            className={`pd-option-btn ${selectedSize === size ? 'active' : ''}`}
                                            onClick={() => setSelectedSize(size)}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Color Selection */}
                        {currentProduct.colors?.length > 0 && (
                            <div className="pd-option">
                                <h4 className="pd-option-label">Color</h4>
                                <div className="pd-options-grid">
                                    {currentProduct.colors.map(color => (
                                        <button
                                            key={color}
                                            className={`pd-option-btn ${selectedColor === color ? 'active' : ''}`}
                                            onClick={() => setSelectedColor(color)}
                                        >
                                            {color}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Quantity */}
                        <div className="pd-option">
                            <h4 className="pd-option-label">Quantity</h4>
                            <div className="pd-quantity">
                                <button className="qty-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                                    <FiMinus size={16} />
                                </button>
                                <span className="qty-value">{quantity}</span>
                                <button className="qty-btn" onClick={() => setQuantity(Math.min(currentProduct.stock || 10, quantity + 1))}>
                                    <FiPlus size={16} />
                                </button>
                                <span className="stock-info">
                                    {currentProduct.stock > 0
                                        ? `${currentProduct.stock} in stock`
                                        : 'Out of stock'}
                                </span>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="pd-actions">
                            <button
                                className="btn btn-primary btn-lg"
                                onClick={handleAddToCart}
                                disabled={currentProduct.stock === 0}
                            >
                                <FiShoppingCart size={20} /> Add to Cart
                            </button>
                            <button
                                className="btn btn-accent btn-lg"
                                onClick={handleBuyNow}
                                disabled={currentProduct.stock === 0}
                            >
                                Buy Now
                            </button>
                            <button className="btn btn-secondary btn-icon">
                                <FiHeart size={20} />
                            </button>
                        </div>

                        {/* Features */}
                        <div className="pd-features">
                            <div className="pd-feature">
                                <FiTruck size={18} />
                                <span>Free delivery on orders above ₹999</span>
                            </div>
                            <div className="pd-feature">
                                <FiRefreshCw size={18} />
                                <span>7 days easy return</span>
                            </div>
                            <div className="pd-feature">
                                <FiShield size={18} />
                                <span>Secure payment guaranteed</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
