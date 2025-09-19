import React, { useEffect, useState } from 'react';
import { Product } from '../types';
import { fetchProducts } from '../services/api';

type ProductListProps = {
    products: Product[];
};

const ProductList: React.FC<ProductListProps> = ({ products }) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map(product => (
            <div key={product.id} className="border p-4 rounded-lg flex flex-col items-center">
                {/* <h2>{product.imgUrl}</h2> */}
                <h2 className="text-lg font-bold">{product.name}</h2>
                <p className="text-sm text-gray-600">{product.description}</p>
                <p className="text-xl font-semibold">${product.price}</p>
                <button className="mt-2 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
                    Add to Cart
                </button>
            </div>
        ))}
    </div>
);

export default ProductList;