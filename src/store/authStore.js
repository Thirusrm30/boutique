import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Mock Data
const MOCK_USER = {
    uid: 'mock-user-123',
    name: 'Test User',
    email: 'test@example.com',
    phone: '1234567890',
    role: 'customer',
    addresses: [
        {
            id: 'addr-1',
            label: 'Home',
            street: '123 Mock Street',
            city: 'Mock City',
            state: 'Mock State',
            pincode: '123456'
        }
    ]
};

const useAuthStore = create(
    persist(
        (set, get) => ({
            user: null,
            isAuthenticated: false,
            isAdmin: false,
            loading: false,
            error: null,

            setLoading: (loading) => set({ loading }),
            setError: (error) => set({ error }),
            clearError: () => set({ error: null }),

            register: async (email, password, name, phone) => {
                set({ loading: true });
                await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate delay

                const newUser = {
                    ...MOCK_USER,
                    email,
                    name,
                    phone
                };

                set({
                    user: newUser,
                    isAuthenticated: true,
                    isAdmin: false,
                    loading: false
                });
                return { success: true };
            },

            login: async (email, password) => {
                set({ loading: true, error: null });
                await new Promise(resolve => setTimeout(resolve, 1000));

                // Admin login simulation
                if (email === 'admin@boutique.com' && password === 'admin123') {
                    set({
                        user: { ...MOCK_USER, name: 'Admin User', email, role: 'admin' },
                        isAuthenticated: true,
                        isAdmin: true,
                        loading: false
                    });
                    return { success: true, role: 'admin' };
                }

                // Customer login
                if (password === 'password') {
                    set({
                        user: { ...MOCK_USER, email },
                        isAuthenticated: true,
                        isAdmin: false,
                        loading: false
                    });
                    return { success: true, role: 'customer' };
                }

                set({ loading: false, error: 'Invalid credentials (try password: "password")' });
                return { success: false, error: 'Invalid credentials' };
            },

            logout: async () => {
                set({ user: null, isAuthenticated: false, isAdmin: false });
            },

            resetPassword: async () => {
                await new Promise(resolve => setTimeout(resolve, 1000));
                return { success: true };
            },

            updateUserProfile: async (data) => {
                set({ loading: true });
                await new Promise(resolve => setTimeout(resolve, 500));
                set(state => ({
                    user: { ...state.user, ...data },
                    loading: false
                }));
                return { success: true };
            },

            addAddress: async (address) => {
                set({ loading: true });
                await new Promise(resolve => setTimeout(resolve, 500));
                const newAddress = { ...address, id: Date.now().toString() };
                set(state => ({
                    user: { ...state.user, addresses: [...state.user.addresses, newAddress] },
                    loading: false
                }));
                return { success: true };
            },

            removeAddress: async (addressId) => {
                set({ loading: true });
                await new Promise(resolve => setTimeout(resolve, 500));
                set(state => ({
                    user: { ...state.user, addresses: state.user.addresses.filter(a => a.id !== addressId) },
                    loading: false
                }));
                return { success: true };
            }
        }),
        {
            name: 'boutique-auth-mock',
            partialize: (state) => ({
                user: state.user,
                isAuthenticated: state.isAuthenticated,
                isAdmin: state.isAdmin
            })
        }
    )
);

export default useAuthStore;
