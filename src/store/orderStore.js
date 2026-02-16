import { create } from 'zustand';

// Mock Data
let MOCK_ORDERS = [
    {
        id: 'ord-1001',
        userId: 'mock-user-123',
        userName: 'Test User',
        userEmail: 'test@example.com',
        items: [
            { id: 'prod-1', name: 'Elegant Silk Saree', price: 2499, quantity: 1, image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&q=80' }
        ],
        total: 2598,
        status: 'delivered',
        createdAt: '2023-10-15T10:30:00Z'
    },
    {
        id: 'ord-1002',
        userId: 'mock-user-123',
        userName: 'Test User',
        userEmail: 'test@example.com',
        items: [
            { id: 'prod-2', name: 'Classic Denim Jacket', price: 1299, quantity: 2, image: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=500&q=80' }
        ],
        total: 2697,
        status: 'pending',
        createdAt: new Date().toISOString()
    }
];

const useOrderStore = create((set, get) => ({
    orders: [],
    userOrders: [],
    loading: false,
    error: null,

    createOrder: async (orderData) => {
        set({ loading: true, error: null });
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate processing

        const newOrder = {
            ...orderData,
            id: `ord-${Date.now()}`,
            status: 'pending',
            createdAt: new Date().toISOString()
        };

        MOCK_ORDERS.unshift(newOrder); // Add to mock DB

        set({ loading: false });
        return { success: true, orderId: newOrder.id };
    },

    fetchUserOrders: async (userId) => {
        set({ loading: true });
        await new Promise(resolve => setTimeout(resolve, 800));

        // Filter mock orders for this user
        const userOrders = MOCK_ORDERS.filter(o => o.userId === userId || userId === 'mock-user-123'); // fallback for demo
        set({ userOrders, loading: false });
    },

    fetchAllOrders: async () => {
        set({ loading: true });
        await new Promise(resolve => setTimeout(resolve, 800));
        set({ orders: [...MOCK_ORDERS], loading: false });
    },

    updateOrderStatus: async (orderId, status) => {
        set({ loading: true });
        await new Promise(resolve => setTimeout(resolve, 600));

        const idx = MOCK_ORDERS.findIndex(o => o.id === orderId);
        if (idx !== -1) {
            MOCK_ORDERS[idx].status = status;
            set(state => ({
                orders: state.orders.map(o => o.id === orderId ? { ...o, status } : o),
                loading: false
            }));
            return { success: true };
        }
        return { success: false, error: 'Order not found' };
    }
}));

export default useOrderStore;
