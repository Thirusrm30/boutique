import { useEffect, useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiX, FiImage, FiSave } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import useProductStore from '../../store/productStore';
import './Admin.css';

const emptyProduct = {
    name: '', description: '', price: '', originalPrice: '',
    category: 'Casual Wear', stock: '', images: [],
    sizes: [], colors: [], featured: false
};

const AdminProducts = () => {
    const { products, fetchProducts, addProduct, updateProduct, deleteProduct, categories, loading } = useProductStore();
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({ ...emptyProduct });
    const [searchQuery, setSearchQuery] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [sizeInput, setSizeInput] = useState('');
    const [colorInput, setColorInput] = useState('');

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleOpenForm = (product = null) => {
        if (product) {
            setEditingId(product.id);
            setFormData({
                name: product.name || '',
                description: product.description || '',
                price: product.price || '',
                originalPrice: product.originalPrice || '',
                category: product.category || 'Casual Wear',
                stock: product.stock || '',
                images: product.images || [],
                sizes: product.sizes || [],
                colors: product.colors || [],
                featured: product.featured || false
            });
        } else {
            setEditingId(null);
            setFormData({ ...emptyProduct });
        }
        setShowForm(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.price || !formData.stock) {
            toast.error('Please fill in required fields');
            return;
        }

        const data = {
            ...formData,
            price: Number(formData.price),
            originalPrice: formData.originalPrice ? Number(formData.originalPrice) : null,
            stock: Number(formData.stock)
        };

        let result;
        if (editingId) {
            result = await updateProduct(editingId, data);
            if (result.success) toast.success('Product updated!');
        } else {
            result = await addProduct(data);
            if (result.success) toast.success('Product added!');
        }

        if (result?.success) {
            setShowForm(false);
            setFormData({ ...emptyProduct });
            setEditingId(null);
            fetchProducts();
        } else {
            toast.error(result?.error || 'Failed');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this product?')) return;
        const result = await deleteProduct(id);
        if (result.success) toast.success('Product deleted');
    };

    const addImage = () => {
        if (imageUrl.trim()) {
            setFormData(prev => ({ ...prev, images: [...prev.images, imageUrl.trim()] }));
            setImageUrl('');
        }
    };

    const removeImage = (index) => {
        setFormData(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== index) }));
    };

    const addSize = () => {
        if (sizeInput.trim() && !formData.sizes.includes(sizeInput.trim())) {
            setFormData(prev => ({ ...prev, sizes: [...prev.sizes, sizeInput.trim()] }));
            setSizeInput('');
        }
    };

    const addColor = () => {
        if (colorInput.trim() && !formData.colors.includes(colorInput.trim())) {
            setFormData(prev => ({ ...prev, colors: [...prev.colors, colorInput.trim()] }));
            setColorInput('');
        }
    };

    const filteredProducts = products.filter(p =>
        p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div>
            <div className="admin-page-header">
                <div>
                    <h1 className="page-title">Products</h1>
                    <p className="page-subtitle">{products.length} products total</p>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <div className="admin-search">
                        <FiSearch className="search-icon-inner" size={16} />
                        <input
                            className="input-field"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <button className="btn btn-primary" onClick={() => handleOpenForm()}>
                        <FiPlus size={16} /> Add Product
                    </button>
                </div>
            </div>

            {/* Product Form Modal */}
            <AnimatePresence>
                {showForm && (
                    <div className="overlay" onClick={() => setShowForm(false)}>
                        <motion.div
                            className="modal"
                            style={{ maxWidth: '700px', maxHeight: '85vh' }}
                            onClick={(e) => e.stopPropagation()}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                        >
                            <div className="modal-header">
                                <h2>{editingId ? 'Edit Product' : 'Add New Product'}</h2>
                                <button className="btn btn-ghost btn-icon" onClick={() => setShowForm(false)}>
                                    <FiX size={20} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="admin-form">
                                <div className="input-group full-width">
                                    <label>Product Name *</label>
                                    <input className="input-field" placeholder="e.g., Cotton Kurta Set"
                                        value={formData.name}
                                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                        required
                                    />
                                </div>

                                <div className="input-group full-width">
                                    <label>Description</label>
                                    <textarea className="input-field" placeholder="Product description..."
                                        value={formData.description}
                                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                                    />
                                </div>

                                <div className="input-group">
                                    <label>Price (₹) *</label>
                                    <input className="input-field" type="number" placeholder="999"
                                        value={formData.price}
                                        onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                                        required
                                    />
                                </div>

                                <div className="input-group">
                                    <label>Original Price (₹)</label>
                                    <input className="input-field" type="number" placeholder="1499 (for discount)"
                                        value={formData.originalPrice}
                                        onChange={(e) => setFormData(prev => ({ ...prev, originalPrice: e.target.value }))}
                                    />
                                </div>

                                <div className="input-group">
                                    <label>Category *</label>
                                    <select className="input-field"
                                        value={formData.category}
                                        onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                                    >
                                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>

                                <div className="input-group">
                                    <label>Stock Quantity *</label>
                                    <input className="input-field" type="number" placeholder="50"
                                        value={formData.stock}
                                        onChange={(e) => setFormData(prev => ({ ...prev, stock: e.target.value }))}
                                        required
                                    />
                                </div>

                                {/* Images */}
                                <div className="input-group full-width">
                                    <label><FiImage size={14} /> Product Images (URLs)</label>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <input className="input-field" placeholder="Paste image URL"
                                            value={imageUrl} onChange={(e) => setImageUrl(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addImage())}
                                        />
                                        <button type="button" className="btn btn-secondary" onClick={addImage}>Add</button>
                                    </div>
                                    {formData.images.length > 0 && (
                                        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                                            {formData.images.map((img, i) => (
                                                <div key={i} style={{ position: 'relative', width: '60px', height: '60px' }}>
                                                    <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }} />
                                                    <button type="button" onClick={() => removeImage(i)}
                                                        style={{ position: 'absolute', top: '-6px', right: '-6px', width: '20px', height: '20px', borderRadius: '50%', background: 'var(--error)', color: 'white', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                        ×
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Sizes */}
                                <div className="input-group">
                                    <label>Sizes</label>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <input className="input-field" placeholder="e.g., S, M, L"
                                            value={sizeInput} onChange={(e) => setSizeInput(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSize())}
                                        />
                                        <button type="button" className="btn btn-secondary" onClick={addSize}>+</button>
                                    </div>
                                    {formData.sizes.length > 0 && (
                                        <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                                            {formData.sizes.map(s => (
                                                <span key={s} className="badge badge-primary" style={{ cursor: 'pointer' }}
                                                    onClick={() => setFormData(prev => ({ ...prev, sizes: prev.sizes.filter(x => x !== s) }))}>
                                                    {s} ×
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Colors */}
                                <div className="input-group">
                                    <label>Colors</label>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <input className="input-field" placeholder="e.g., Red, Blue"
                                            value={colorInput} onChange={(e) => setColorInput(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addColor())}
                                        />
                                        <button type="button" className="btn btn-secondary" onClick={addColor}>+</button>
                                    </div>
                                    {formData.colors.length > 0 && (
                                        <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                                            {formData.colors.map(c => (
                                                <span key={c} className="badge badge-info" style={{ cursor: 'pointer' }}
                                                    onClick={() => setFormData(prev => ({ ...prev, colors: prev.colors.filter(x => x !== c) }))}>
                                                    {c} ×
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Featured */}
                                <div className="input-group full-width" style={{ flexDirection: 'row', alignItems: 'center', gap: '0.75rem' }}>
                                    <input type="checkbox" id="featured"
                                        checked={formData.featured}
                                        onChange={(e) => setFormData(prev => ({ ...prev, featured: e.target.checked }))}
                                        style={{ width: '18px', height: '18px', accentColor: 'var(--primary-500)' }}
                                    />
                                    <label htmlFor="featured" style={{ cursor: 'pointer' }}>Mark as Featured Product</label>
                                </div>

                                <div className="full-width" style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                                    <button type="submit" className="btn btn-primary" disabled={loading}>
                                        {loading ? <span className="btn-spinner"></span> : <>
                                            <FiSave size={16} /> {editingId ? 'Update Product' : 'Add Product'}
                                        </>}
                                    </button>
                                    <button type="button" className="btn btn-ghost" onClick={() => setShowForm(false)}>
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Products Table */}
            <div className="admin-table-wrapper">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Featured</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.length > 0 ? filteredProducts.map(product => (
                            <tr key={product.id}>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        {product.images?.[0] ? (
                                            <img src={product.images[0]} alt="" style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover' }} />
                                        ) : (
                                            <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <FiImage size={16} style={{ color: 'var(--text-muted)' }} />
                                            </div>
                                        )}
                                        <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{product.name}</span>
                                    </div>
                                </td>
                                <td><span className="badge badge-primary">{product.category}</span></td>
                                <td style={{ fontWeight: 600, color: 'var(--accent-400)' }}>₹{product.price?.toLocaleString()}</td>
                                <td>
                                    <span className={`badge ${product.stock === 0 ? 'badge-error' : product.stock <= 10 ? 'badge-warning' : 'badge-success'}`}>
                                        {product.stock}
                                    </span>
                                </td>
                                <td>{product.featured ? '⭐' : '—'}</td>
                                <td>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button className="btn btn-ghost btn-sm" onClick={() => handleOpenForm(product)}>
                                            <FiEdit2 size={14} />
                                        </button>
                                        <button className="btn btn-ghost btn-sm" style={{ color: 'var(--error)' }} onClick={() => handleDelete(product.id)}>
                                            <FiTrash2 size={14} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="6" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                                    No products found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminProducts;
