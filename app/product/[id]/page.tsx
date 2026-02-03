'use client';

import React, { useState, useEffect, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ShoppingCart, Star } from 'lucide-react';

interface Product {
    id?: string;
    productName?: string;
    price?: string;
    originalPrice?: string;
    discount?: string;
    quantity?: number;
    isActive?: string;
    description?: string;
    imageUrl?: string;
    imageUrl2?: string;
    imageUrl3?: string;
    imageUrl4?: string;
    imageUrl5?: string;
    category?: string;
    reviews?: any[];
}

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [cartLoading, setCartLoading] = useState(false);
    const [cartMessage, setCartMessage] = useState('');
    const [buyNowLoading, setBuyNowLoading] = useState(false);
    const [buyNowMessage, setBuyNowMessage] = useState('');
    
    const resolvedParams = use(params);
    
    useEffect(() => {
        fetchProduct();
    }, [resolvedParams.id]);

    const fetchProduct = async () => {
        try {
            console.log('Fetching product with ID:', resolvedParams.id);
            const response = await fetch(`/api/proxy/public/getProductById/${resolvedParams.id}`);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            console.log('Product data received:', data);
            setProduct(data);
        } catch (error) {
            console.error('Error fetching product:', error);
            const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
            setError(`Failed to fetch product: ${errorMessage}`);
        } finally {
            setLoading(false);
        }
    };

    const buyNow = async () => {
        // Check if user is logged in
        const token = localStorage.getItem('token');
        console.log('Buy Now - Token from localStorage:', token ? 'exists' : 'missing');
        
        if (!token) {
            setBuyNowMessage('Please login to proceed with purchase');
            setTimeout(() => setBuyNowMessage(''), 3000);
            return;
        }

        setBuyNowLoading(true);
        setBuyNowMessage('');

        try {
            // Store buy now data in localStorage for checkout page
            const buyNowData = {
                productId: parseInt(product.id),
                productName: product.productName,
                price: product.price,
                quantity: quantity,
                imageUrl: product.imageUrl,
                size: "Standard"
            };

            localStorage.setItem('buyNowData', JSON.stringify(buyNowData));
            console.log('Buy Now data stored:', buyNowData);

            setBuyNowMessage('Redirecting to checkout...');
            
            // Redirect to checkout page
            setTimeout(() => {
                window.location.href = '/checkout';
            }, 1000);

        } catch (error) {
            console.error('Buy Now Error:', error);
            setBuyNowMessage('Failed to prepare checkout. Please try again.');
            setBuyNowLoading(false);
            setTimeout(() => setBuyNowMessage(''), 3000);
        }
    };

    const addToCart = async () => {
        // Check if user is logged in
        const token = localStorage.getItem('token');
        console.log('Token from localStorage:', token ? 'exists' : 'missing');
        console.log('Token length:', token?.length || 0);
        console.log('Token starts with:', token?.substring(0, 20) + '...');
        
        if (!token) {
            setCartMessage('Please login to add items to cart');
            setTimeout(() => setCartMessage(''), 3000);
            return;
        }

        setCartLoading(true);
        setCartMessage('');

        try {
            const url = `http://localhost:8085/user/cart/add/${product.id}?quantity=${quantity}`;
            console.log('Making request to:', url);
            console.log('Product ID:', product.id);
            
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });

            console.log('Response status:', response.status);
            console.log('Response ok:', response.ok);

            if (response.ok) {
                const data = await response.json();
                setCartMessage('Product added to cart successfully!');
                // Reset quantity after successful addition
                setQuantity(1);
            } else if (response.status === 401) {
                // Token expired or invalid, clear it and redirect to login
                console.log('401 Unauthorized - token may be expired');
                console.log('Clearing token and user from localStorage');
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                setCartMessage('Session expired. Please login again.');
                setTimeout(() => {
                    window.location.href = 'http://localhost:8085/auth/google';
                }, 2000);
            } else {
                const errorData = await response.json().catch(() => ({}));
                console.log('Error response:', errorData);
                setCartMessage(`Failed to add to cart: ${errorData.message || 'Please try again'}`);
            }
        } catch (error) {
            console.error('Error adding to cart:', error);
            setCartMessage('Network error. Please try again.');
        } finally {
            setCartLoading(false);
            // Clear message after 3 seconds
            setTimeout(() => setCartMessage(''), 3000);
        }
    };

    const images = [
        product?.imageUrl,
        product?.imageUrl2,
        product?.imageUrl3,
        product?.imageUrl4,
        product?.imageUrl5
    ].filter(Boolean);

    if (loading) {
        return (
            <div style={{ minHeight: '100vh', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ 
                        display: 'inline-block', 
                        width: '48px', 
                        height: '48px', 
                        border: '4px solid #f3f3f3', 
                        borderTop: '4px solid #d97706', 
                        borderRadius: '50%', 
                        animation: 'spin 1s linear infinite' 
                    }}></div>
                    <p style={{ marginTop: '16px', color: '#6b7280' }}>Loading product...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ minHeight: '100vh', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                    <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#dc2626', marginBottom: '16px' }}>Error</h1>
                    <p style={{ color: '#6b7280', marginBottom: '16px' }}>{error}</p>
                    <Link href="/" style={{ color: '#d97706', textDecoration: 'none', fontWeight: '500' }}>
                        Return to Home
                    </Link>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div style={{ minHeight: '100vh', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                    <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#111827', marginBottom: '16px' }}>Product Not Found</h1>
                    <p style={{ color: '#6b7280', marginBottom: '16px' }}>The product you're looking for doesn't exist.</p>
                    <Link href="/" style={{ color: '#d97706', textDecoration: 'none', fontWeight: '500' }}>
                        Return to Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'white', margin: 0, padding: 0 }}>
            {/* Simple Back Link - No Banner */}
            <div style={{ backgroundColor: 'white', borderBottom: '1px solid #e5e7eb' }}>
                <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '12px 16px' }}>
                    <Link href="/" style={{ 
                        display: 'inline-flex', 
                        alignItems: 'center', 
                        color: '#6b7280', 
                        textDecoration: 'none',
                        fontSize: '14px'
                    }}>
                        <ArrowLeft size={16} style={{ marginRight: '8px' }} />
                        Back
                    </Link>
                </div>
            </div>

            {/* Product Content - NO BANNER */}
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 16px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px' }}>
                    <style jsx>{`
                        @media (max-width: 768px) {
                            div[style*="grid-template-columns: 1fr 1fr"] {
                                grid-template-columns: 1fr !important;
                                gap: 24px !important;
                            }
                            h1[style*="fontSize: '32px'"] {
                                font-size: 24px !important;
                            }
                            span[style*="fontSize: '36px'"] {
                                font-size: 28px !important;
                            }
                            span[style*="fontSize: '20px'"] {
                                font-size: 16px !important;
                            }
                            button[style*="fontSize: '18px'"] {
                                font-size: 16px !important;
                                padding: 14px !important;
                            }
                            div[style*="gridTemplateColumns: '1fr 1fr'"] {
                                grid-template-columns: 1fr !important;
                                gap: 12px !important;
                            }
                        }
                    `}</style>
                    {/* Product Image - NOT A BANNER */}
                    <div>
                        <div style={{ 
                            position: 'relative', 
                            backgroundColor: '#f9fafb', 
                            borderRadius: '8px', 
                            overflow: 'hidden',
                            width: '100%',
                            aspectRatio: '1'
                        }}>
                            <Image
                                src={images[selectedImage] || '/images/placeholder.jpg'} 
                                alt={product.productName || 'Product'}
                                fill
                                style={{ objectFit: 'contain' }}
                                priority
                            />
                            {product.discount && (
                                <div style={{
                                    position: 'absolute',
                                    top: '16px',
                                    left: '16px',
                                    backgroundColor: '#ef4444',
                                    color: 'white',
                                    padding: '4px 12px',
                                    borderRadius: '9999px',
                                    fontSize: '14px',
                                    fontWeight: 'bold'
                                }}>
                                    {product.discount}% OFF
                                </div>
                            )}
                        </div>
                        
                        {/* Thumbnails */}
                        {images.length > 1 && (
                            <div style={{ 
                                display: 'flex', 
                                gap: '8px', 
                                marginTop: '16px',
                                overflowX: 'auto',
                                paddingBottom: '4px'
                            }}>
                                {images.map((image, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImage(index)}
                                        style={{
                                            flexShrink: 0,
                                            width: '60px',
                                            height: '60px',
                                            borderRadius: '8px',
                                            overflow: 'hidden',
                                            border: selectedImage === index ? '2px solid #d97706' : '2px solid #e5e7eb',
                                            position: 'relative',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        <Image
                                            src={image}
                                            alt={`Thumbnail ${index + 1}`}
                                            fill
                                            style={{ objectFit: 'cover' }}
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Details */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <div>
                            <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#111827', marginBottom: '8px' }}>
                                {product.productName}
                            </h1>
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} style={{ color: '#fbbf24', fill: '#fbbf24' }} />
                                ))}
                                <span style={{ marginLeft: '8px', fontSize: '14px', color: '#6b7280' }}>(4.5)</span>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
                                <span style={{ fontSize: '36px', fontWeight: 'bold', color: '#d97706' }}>
                                    ₹{product.price}
                                </span>
                                {product.originalPrice && (
                                    <span style={{ fontSize: '20px', color: '#6b7280', textDecoration: 'line-through' }}>
                                        ₹{product.originalPrice}
                                    </span>
                                )}
                            </div>
                        </div>

                        <div>
                            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>Description</h3>
                            <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                                {product.description}
                            </p>
                        </div>

                        <div>
                            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>Quantity</h3>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '8px',
                                        border: '1px solid #d1d5db',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        backgroundColor: 'white'
                                    }}
                                >
                                    −
                                </button>
                                <input
                                    type="number"
                                    value={quantity}
                                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                    style={{
                                        width: '80px',
                                        height: '40px',
                                        textAlign: 'center',
                                        border: '1px solid #d1d5db',
                                        borderRadius: '8px'
                                    }}
                                />
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '8px',
                                        border: '1px solid #d1d5db',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        backgroundColor: 'white'
                                    }}
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {/* Cart Message */}
                            {cartMessage && (
                                <div style={{
                                    padding: '12px 16px',
                                    borderRadius: '8px',
                                    fontSize: '14px',
                                    fontWeight: '500',
                                    backgroundColor: cartMessage.includes('successfully') ? '#f0fdf4' : '#fef2f2',
                                    color: cartMessage.includes('successfully') ? '#166534' : '#dc2626',
                                    border: `1px solid ${cartMessage.includes('successfully') ? '#bbf7d0' : '#fecaca'}`
                                }}>
                                    {cartMessage}
                                </div>
                            )}
                            
                            <button 
                                onClick={addToCart}
                                disabled={cartLoading}
                                style={{
                                    width: '100%',
                                    backgroundColor: cartLoading ? '#92400e' : '#d97706',
                                    color: 'white',
                                    padding: '16px',
                                    borderRadius: '12px',
                                    fontSize: '18px',
                                    fontWeight: '600',
                                    cursor: cartLoading ? 'not-allowed' : 'pointer',
                                    border: 'none',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '8px',
                                    opacity: cartLoading ? 0.7 : 1
                                }}
                            >
                                {cartLoading ? (
                                    <>
                                        <div style={{
                                            width: '20px',
                                            height: '20px',
                                            border: '2px solid #ffffff',
                                            borderTop: '2px solid transparent',
                                            borderRadius: '50%',
                                            animation: 'spin 1s linear infinite'
                                        }}></div>
                                        <span>Adding...</span>
                                    </>
                                ) : (
                                    <>
                                        <ShoppingCart size={20} />
                                        <span>Add to Cart</span>
                                    </>
                                )}
                            </button>
                            {buyNowMessage && (
                                <div style={{
                                    padding: '12px 16px',
                                    borderRadius: '8px',
                                    fontSize: '14px',
                                    fontWeight: '500',
                                    backgroundColor: buyNowMessage.includes('successfully') ? '#f0fdf4' : '#fef2f2',
                                    color: buyNowMessage.includes('successfully') ? '#166534' : '#dc2626',
                                    border: `1px solid ${buyNowMessage.includes('successfully') ? '#bbf7d0' : '#fecaca'}`
                                }}>
                                    {buyNowMessage}
                                </div>
                            )}
                            
                            <button 
                                onClick={buyNow}
                                disabled={buyNowLoading}
                                style={{
                                    width: '100%',
                                    backgroundColor: buyNowLoading ? '#374151' : '#111827',
                                    color: 'white',
                                    padding: '16px',
                                    borderRadius: '12px',
                                    fontSize: '18px',
                                    fontWeight: '600',
                                    cursor: buyNowLoading ? 'not-allowed' : 'pointer',
                                    border: 'none',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '8px',
                                    opacity: buyNowLoading ? 0.7 : 1
                                }}
                            >
                                {buyNowLoading ? (
                                    <>
                                        <div style={{
                                            width: '20px',
                                            height: '20px',
                                            border: '2px solid #ffffff',
                                            borderTop: '2px solid transparent',
                                            borderRadius: '50%',
                                            animation: 'spin 1s linear infinite'
                                        }}></div>
                                        <span>Processing...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Buy Now</span>
                                    </>
                                )}
                            </button>
                        </div>

                        <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '24px', fontSize: '14px' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                <div>
                                    <span style={{ color: '#6b7280' }}>Category:</span>
                                    <span style={{ marginLeft: '8px', fontWeight: '500', color: '#111827' }}>{product.category}</span>
                                </div>
                                <div>
                                    <span style={{ color: '#6b7280' }}>Availability:</span>
                                    <span style={{ 
                                        marginLeft: '8px', 
                                        fontWeight: '500', 
                                        color: product.isActive === 'true' ? '#059669' : '#dc2626' 
                                    }}>
                                        {product.isActive === 'true' ? 'In Stock' : 'Out of Stock'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
