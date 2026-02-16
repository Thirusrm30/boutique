import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiFilter, FiX, FiGrid, FiList, FiChevronDown } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import useProductStore from '../../store/productStore';
import ProductCard from '../../components/products/ProductCard';
import './Products.css';

const Products = () => {
    const [searchParams] = useSearchParams();
    const [showFilters, setShowFilters] = useState(false);
    const [viewMode, setViewMode] = useState('grid');
    const [localFilters, setLocalFilters] = useState({
        category: '', minPrice: 0, maxPrice: 10000, sortBy: 'newest'
    });

    const { products, loading, fetchProducts, categories } = useProductStore();

    useEffect(() => {
        const category = searchParams.get('category') || '';
        const search = searchParams.get('search') || '';
        setLocalFilters(prev => ({ ...prev, category }));
        fetchProducts({ category, search });
    }, [searchParams]);

    const handleFilterChange = (key, value) => {
        const updated = { ...localFilters, [key]: value };
        setLocalFilters(updated);
        fetchProducts(updated);
    };

    const clearFilters = () => {
        const reset = { category: '', minPrice: 0, maxPrice: 10000, sortBy: 'newest' };
        setLocalFilters(reset);
        fetchProducts(reset);
    };

    const activeFilterCount = [
        localFilters.category,
        localFilters.minPrice > 0,
        localFilters.maxPrice < 10000
    ].filter(Boolean).length;

    return (
        <div className="products-page">
            <div className="container">
                {/* Header */}
                <div className="products-header">
                    <div>
                        <h1 className="page-title">
                            {localFilters.category || searchParams.get('search')
                                ? localFilters.category || `Results: "${searchParams.get('search')}"`
                                : 'All Products'}
                        </h1>
                        <p className="page-subtitle">{products.length} products found</p>
                    </div>
                    <div className="products-controls">
                        <button
                            className={`btn btn-secondary ${showFilters ? 'active' : ''}`}
                            onClick={() => setShowFilters(!showFilters)}
                        >
                            <FiFilter size={16} />
                            Filters
                            {activeFilterCount > 0 && (
                                <span className="filter-count">{activeFilterCount}</span>
                            )}
                        </button>
                        <div className="view-toggle">
                            <button
                                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                                onClick={() => setViewMode('grid')}
                            >
                                <FiGrid size={16} />
                            </button>
                            <button
                                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                                onClick={() => setViewMode('list')}
                            >
                                <FiList size={16} />
                            </button>
                        </div>
                        <div className="sort-select">
                            <select
                                value={localFilters.sortBy}
                                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                                className="input-field"
                            >
                                <option value="newest">Newest First</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="name">Name A-Z</option>
                            </select>
                            <FiChevronDown className="select-icon" size={14} />
                        </div>
                    </div>
                </div>

                {/* Filters Panel */}
                <AnimatePresence>
                    {showFilters && (
                        <motion.div
                            className="filters-panel"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="filters-content">
                                <div className="filter-section">
                                    <h4 className="filter-label">Category</h4>
                                    <div className="filter-chips">
                                        <button
                                            className={`filter-chip ${!localFilters.category ? 'active' : ''}`}
                                            onClick={() => handleFilterChange('category', '')}
                                        >
                                            All
                                        </button>
                                        {categories.map(cat => (
                                            <button
                                                key={cat}
                                                className={`filter-chip ${localFilters.category === cat ? 'active' : ''}`}
                                                onClick={() => handleFilterChange('category', cat)}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="filter-section">
                                    <h4 className="filter-label">Price Range</h4>
                                    <div className="price-inputs">
                                        <input
                                            type="number"
                                            className="input-field price-input"
                                            placeholder="Min"
                                            value={localFilters.minPrice || ''}
                                            onChange={(e) => handleFilterChange('minPrice', Number(e.target.value))}
                                        />
                                        <span className="price-separator">to</span>
                                        <input
                                            type="number"
                                            className="input-field price-input"
                                            placeholder="Max"
                                            value={localFilters.maxPrice === 10000 ? '' : localFilters.maxPrice}
                                            onChange={(e) => handleFilterChange('maxPrice', Number(e.target.value) || 10000)}
                                        />
                                    </div>
                                </div>

                                {activeFilterCount > 0 && (
                                    <button className="btn btn-ghost" onClick={clearFilters}>
                                        <FiX size={14} /> Clear All Filters
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Products Grid */}
                {loading ? (
                    <div className={`products-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="skeleton" style={{ height: viewMode === 'list' ? '150px' : '350px' }}></div>
                        ))}
                    </div>
                ) : products.length > 0 ? (
                    <div className={`products-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
                        {products.map((product, index) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.03 }}
                            >
                                <ProductCard product={product} />
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <div className="empty-icon">🔍</div>
                        <h3>No products found</h3>
                        <p>Try adjusting your filters or search terms</p>
                        <button className="btn btn-primary" onClick={clearFilters}>Clear Filters</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Products;
