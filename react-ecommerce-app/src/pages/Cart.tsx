import React from 'react';
import useCart from '../hooks/useCart';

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
                    <ul className="space-y-4">
                        {cart.map(item => (
                            <li key={item.id} className="flex justify-between items-center border-b pb-2">
                                <div>
                                    <h2 className="text-lg">{item.name}</h2>
                                    <p>Price: ${item.price}</p>
                                </div>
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
                        className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
                    >
                        Clear Cart
                    </button>
                </div>
            )}
        </div>
    );
};

export default Cart;