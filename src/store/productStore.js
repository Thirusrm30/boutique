import { create } from 'zustand';

// Mock Data
const MOCK_PRODUCTS = [
    {
        id: 'prod-1',
        name: 'Elegant Silk Saree',
        price: 2499,
        category: 'Ethnic Wear',
        stock: 15,
        description: 'Beautiful handwoven silk saree perfect for festivals.',
        images: ['https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&q=80'],
        image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&q=80',
        rating: 4.5,
        reviews: 12
    },
    {
        id: 'prod-2',
        name: 'Classic Denim Jacket',
        price: 1299,
        category: 'Casual Wear',
        stock: 8,
        description: 'Stylish denim jacket for everyday collage look.',
        images: ['https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=500&q=80'],
        image: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=500&q=80',
        rating: 4.2,
        reviews: 8
    },
    {
        id: 'prod-3',
        name: 'Floral Maxi Dress',
        price: 899,
        category: 'Casual Wear',
        stock: 20,
        description: 'Comfortable cotton maxi dress with floral prints.',
        images: ['https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=500&q=80'],
        image: 'https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=500&q=80',
        rating: 4.0,
        reviews: 5
    },
    {
        id: 'prod-4',
        name: 'Embroidered Kurta',
        price: 1599,
        category: 'Ethnic Wear',
        stock: 5,
        description: 'Intricate embroidery on premium cotton fabric.',
        images: ['https://images.unsplash.com/photo-1583391733958-e02376e9ced3?w=500&q=80'],
        image: 'https://images.unsplash.com/photo-1583391733958-e02376e9ced3?w=500&q=80',
        rating: 4.8,
        reviews: 20
    }
];

const useProductStore = create((set, get) => ({
    products: [],
    featuredProducts: [],
    currentProduct: null,
    loading: false,
    error: null,

    fetchProducts: async ({ category, sortBy } = {}) => {
        set({ loading: true });
        await new Promise(resolve => setTimeout(resolve, 800)); // Simulate network

        let filtered = [...MOCK_PRODUCTS];

        if (category && category !== 'All') {
            filtered = filtered.filter(p => p.category === category);
        }

        if (sortBy === 'price-low') filtered.sort((a, b) => a.price - b.price);
        if (sortBy === 'price-high') filtered.sort((a, b) => b.price - a.price);

        set({ products: filtered, loading: false });
    },

    fetchFeaturedProducts: async () => {
        set({ loading: true });
        await new Promise(resolve => setTimeout(resolve, 600));
        set({ featuredProducts: MOCK_PRODUCTS.slice(0, 3), loading: false });
    },

    fetchProductById: async (id) => {
        set({ loading: true });
        await new Promise(resolve => setTimeout(resolve, 500));
        const product = MOCK_PRODUCTS.find(p => p.id === id);
        if (product) {
            set({ currentProduct: product, loading: false });
        } else {
            set({ error: 'Product not found', loading: false });
        }
    },

    // Admin Actions (Mock)
    addProduct: async (productData) => {
        set({ loading: true });
        await new Promise(resolve => setTimeout(resolve, 800));
        const newProd = { ...productData, id: `prod-${Date.now()}` };
        MOCK_PRODUCTS.push(newProd); // Update mock data securely
        set(state => ({ products: [newProd, ...state.products], loading: false }));
        return { success: true };
    },

    updateProduct: async (id, data) => {
        set({ loading: true });
        await new Promise(resolve => setTimeout(resolve, 600));
        const idx = MOCK_PRODUCTS.findIndex(p => p.id === id);
        if (idx !== -1) {
            MOCK_PRODUCTS[idx] = { ...MOCK_PRODUCTS[idx], ...data };
            set(state => ({
                products: state.products.map(p => p.id === id ? { ...p, ...data } : p),
                loading: false
            }));
        }
        return { success: true };
    },

    deleteProduct: async (id) => {
        set({ loading: true });
        await new Promise(resolve => setTimeout(resolve, 500));
        const idx = MOCK_PRODUCTS.findIndex(p => p.id === id);
        if (idx !== -1) MOCK_PRODUCTS.splice(idx, 1);

        set(state => ({
            products: state.products.filter(p => p.id !== id),
            loading: false
        }));
        return { success: true };
    }
}));

export default useProductStore;
