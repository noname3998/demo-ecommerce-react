import React from 'react';
import useCart from '../hooks/useCart';
import { CartItem } from '../types';

const Cart: React.FC = () => {
    const { cart, removeFromCart, clearCart } = useCart();

    const handleRemove = (id: number) => {
        removeFromCart(id);
    };

    const handleClear = () => {
        clearCart();
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>
            {cart.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div>
                    <ul>
                        {cart.map((item: CartItem) => (
                            <li key={item.id} className="flex justify-between items-center border-b py-2">
                                <span>{item.name} - ${item.price}</span>
                                <button
                                    onClick={() => handleRemove(item.id)}
                                    className="text-red-500 hover:text-red-700"
                                >
                                    Remove
                                </button>
                            </li>
                        ))}
                    </ul>
                    <button
                        onClick={handleClear}
                        className="mt-4 bg-red-500 text-white py-2 px-4 rounded"
                    >
                        Clear Cart
                    </button>
                </div>
            )}
        </div>
    );
};

export default Cart;