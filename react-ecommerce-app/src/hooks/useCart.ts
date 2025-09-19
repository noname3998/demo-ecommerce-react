import { useState } from 'react';
import { CartItem } from '../types';

const useCart = () => {
    const [cart, setCart] = useState<CartItem[]>([]);

    const addToCart = (item: CartItem) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
            if (existingItem) {
                return prevCart.map(cartItem =>
                    cartItem.id === item.id
                        ? { ...cartItem, quantity: cartItem.quantity + 1 }
                        : cartItem
                );
            }
            return [...prevCart, { ...item, quantity: 1 }];
        });
    };

    const removeFromCart = (id: number) => {
        setCart((prevCart) => prevCart.filter(cartItem => cartItem.id !== id));
    };

    const updateCartItemQuantity = (id: number, quantity: number) => {
        setCart((prevCart) =>
            prevCart.map(cartItem =>
                cartItem.id === id ? { ...cartItem, quantity } : cartItem
            )
        );
    };

    const clearCart = () => {
        setCart([]);
    };

    return {
        cart,
        addToCart,
        removeFromCart,
        updateCartItemQuantity,
        clearCart,
    };
};

export default useCart;