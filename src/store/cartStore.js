import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(
    persist(
        (set, get) => ({
            items: [],

            addToCart: (product, quantity = 1, size = '', color = '') => {
                const items = get().items;
                const existingIndex = items.findIndex(
                    item => item.id === product.id && item.size === size && item.color === color
                );

                if (existingIndex >= 0) {
                    const newItems = [...items];
                    newItems[existingIndex].quantity += quantity;
                    set({ items: newItems });
                } else {
                    set({
                        items: [...items, {
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            image: product.images?.[0] || product.image || '',
                            quantity,
                            size,
                            color,
                            stock: product.stock
                        }]
                    });
                }
            },

            removeFromCart: (itemId, size = '', color = '') => {
                set({
                    items: get().items.filter(
                        item => !(item.id === itemId && item.size === size && item.color === color)
                    )
                });
            },

            updateQuantity: (itemId, quantity, size = '', color = '') => {
                if (quantity <= 0) {
                    get().removeFromCart(itemId, size, color);
                    return;
                }
                const items = get().items.map(item => {
                    if (item.id === itemId && item.size === size && item.color === color) {
                        return { ...item, quantity: Math.min(quantity, item.stock || 99) };
                    }
                    return item;
                });
                set({ items });
            },

            clearCart: () => set({ items: [] }),

            getTotal: () => {
                return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0);
            },

            getItemCount: () => {
                return get().items.reduce((sum, item) => sum + item.quantity, 0);
            }
        }),
        { name: 'boutique-cart' }
    )
);

export default useCartStore;
