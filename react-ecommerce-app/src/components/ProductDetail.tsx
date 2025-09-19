import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProductById } from '../services/api';
import { Product } from '../types';

const ProductDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        const fetchProduct = async () => {
            if (!id) return;
            try {
                const data = await fetchProductById(id);
                setProduct(data);
            } catch (err) {
                setError('Failed to fetch product details');
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="p-4">
            {product ? (
                <>
                    <h1 className="text-2xl font-bold">{product.name}</h1>
                    <img src={product.imgUrl} alt={product.name} className="w-full h-auto" />
                    <p className="mt-4">{product.description}</p>
                    <p className="mt-2 text-lg font-semibold">${product.price}</p>
                </>
            ) : (
                <div>Product not found</div>
            )}
        </div>
    );
};

export default ProductDetail;