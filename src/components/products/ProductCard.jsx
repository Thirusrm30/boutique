import { Link } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiStar } from 'react-icons/fi';
import toast from 'react-hot-toast';
import useCartStore from '../../store/cartStore';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useCartStore();

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product);
        toast.success(`${product.name} added to cart!`);
    };

    const imageUrl = product.images?.[0] || product.image || '';
    const hasDiscount = product.originalPrice && product.originalPrice > product.price;
    const discountPercent = hasDiscount
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    return (
        <Link to={`/product/${product.id}`} className="product-card">
            <div className="product-card-image">
                {imageUrl ? (
                    <img src={imageUrl} alt={product.name} loading="lazy" />
                ) : (
                    <div className="product-card-placeholder">
                        <FiShoppingCart size={32} />
                    </div>
                )}

                {/* Badges */}
                <div className="product-card-badges">
                    {hasDiscount && (
                        <span className="badge badge-error">-{discountPercent}%</span>
                    )}
                    {product.featured && (
                        <span className="badge badge-primary">Featured</span>
                    )}
                    {product.stock <= 5 && product.stock > 0 && (
                        <span className="badge badge-warning">Low Stock</span>
                    )}
                    {product.stock === 0 && (
                        <span className="badge badge-error">Out of Stock</span>
                    )}
                </div>

                {/* Quick Actions */}
                <div className="product-card-actions">
                    <button className="product-action-btn" onClick={handleAddToCart} disabled={product.stock === 0}>
                        <FiShoppingCart size={18} />
                    </button>
                    <button className="product-action-btn">
                        <FiHeart size={18} />
                    </button>
                </div>
            </div>

            <div className="product-card-info">
                <span className="product-card-category">{product.category}</span>
                <h3 className="product-card-name">{product.name}</h3>

                {product.rating && (
                    <div className="product-card-rating">
                        <FiStar size={14} fill="var(--accent-400)" stroke="var(--accent-400)" />
                        <span>{product.rating}</span>
                        {product.reviewCount && <span className="review-count">({product.reviewCount})</span>}
                    </div>
                )}

                <div className="product-card-price">
                    <span className="current-price">₹{product.price?.toLocaleString()}</span>
                    {hasDiscount && (
                        <span className="original-price">₹{product.originalPrice?.toLocaleString()}</span>
                    )}
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
