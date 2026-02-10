'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import React, { useState, useEffect } from 'react';
import { ArrowRight } from "lucide-react";
import GiftsGrid from '../GiftsGrid/pagr';
import Link from 'next/link';

interface Product {
    id?: string;
    productName?: string;
    imageUrl?: string;
    price?: string;
    originalPrice?: string;
    discount?: string;
    description?: string;
    [key: string]: any;
}

const Hero = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [latestProducts, setLatestProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [selectedProduct, setSelectedProduct] = useState<any>(null);
    const [showModal, setShowModal] = useState(false);

    const topSellingCategories = [
        { name: "ROUNDNECK T-SHIRTS", image: "/images/home-img-9.jpeg" },
        { name: "COLLAR T-SHIRTS", image: "/images/home-img-10.jpeg" },
        { name: "HOODIES / JACKETS", image: "/images/home-img4.jpeg" },
        { name: "CORPORATE SHIRTS", image: "/images/home-img5.jpeg" },
        { name: "SPORTS JERSEY", image: "/images/home-img6.jpeg" },
        { name: "CAPS", image: "/images/home-img7.jpeg" },
        { name: "BRANDED APPARELS", image: "/images/home-img8.jpeg" },
        { name: "MUGS & BOTTLES", image: "/images/home-img11.jpeg" }
    ];

    // Hero background images
    const heroImages = [
        "/images/hero-bg-1.webp",
        "/images/slide-img1.png",
        "/images/slide-img2.png",
        "/images/slide-img3.png"
    ];

    useEffect(() => {
        fetchProducts();
        fetchLatestProducts();

        // Start image changing animation
        const imageInterval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
        }, 3000); // Change image every 3 seconds

        return () => {
            clearInterval(imageInterval);
        };
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await fetch('/api/proxy/public/getProductByCategory?category=shopRetail&new=true');
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchLatestProducts = async () => {
        try {
            const response = await fetch('/api/proxy/public/getLatestProducts');
            const data = await response.json();
            setLatestProducts(data);
        } catch (error) {
            console.error('Error fetching latest products:', error);
        }
    };

    const slides = [
        {
            id: 1,
            image: '/images/slide-img1.png',
            alt: 'Slide 1'
        },
        {
            id: 2,
            image: '/images/slide-img2.png',
            alt: 'Slide 2'
        },
        {
            id: 3,
            image: '/images/slide-img3.png',
            alt: 'Slide 3'
        }
    ];

    return (

        <div className="relative">
            {/* Floating Hearts */}



            {/* Hero Section with Zoom Effect Background */}
            <div className="relative w-full h-[250px] sm:h-[300px] md:h-[500px] lg:h-[540px] overflow-hidden">
                {/* Changing Background Images with Zoom Effect */}
                <div className="absolute inset-0 w-full h-full">
                    {heroImages.map((image, index) => (
                        <div
                            key={index}
                            className={`absolute inset-0 w-full h-full transition-all duration-1000 ${index === currentImageIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
                                }`}
                        >
                            <img
                                src={image}
                                alt={`Hero background ${index + 1}`}
                                className="w-full h-full"
                            />
                        </div>
                    ))}
                </div>

                {/* Overlay Content */}
                <div className="relative z-10 h-full flex items-center justify-center bg-black/40">
                    <div className="text-center px-4">
                        {/* Subtitle */}
                        {/* <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                            Premium quality gifts with luxury packaging
                        </p> */}

                        {/* CTA Button */}
                        {/* <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105">
                                Shop Now
                            </button>
                            <button className="border-2 border-white text-white hover:bg-white hover:text-amber-600 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300">
                                View Collection
                            </button>
                        </div> */}
                    </div>
                </div>
            </div>

            {/* Marquee Section */}
            <div className="bg-amber-900 py-4 border-t border-amber-800 overflow-hidden">
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-amber-900 to-transparent z-10"></div>
                    <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-amber-900 to-transparent z-10"></div>

                    <div className="whitespace-nowrap">
                        <div className="inline-block animate-marquee">
                            {[...Array(4)].map((_, i) => (
                                <React.Fragment key={i}>
                                    <span className="inline-flex items-center mx-8 text-sm">
                                        <span className="w-2 h-2 bg-white rounded-full mr-2"></span>
                                        <span className="text-white">Free shipping on orders above ₹999</span>
                                    </span>
                                    <span className="inline-block text-amber-300 mx-8">•</span>
                                    <span className="inline-flex items-center mx-8 text-sm">
                                        <span className="w-2 h-2 bg-white rounded-full mr-2"></span>
                                        <span className="text-white">24 - 48 hours delivery available</span>
                                    </span>
                                    <span className="inline-block text-amber-300 mx-8">•</span>
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Product Grid Section - Personal Gifts */}
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">PERSONAL GIFTS</h2>
                    <div className="w-20 h-1 bg-amber-500 mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                    {latestProducts.filter(product => product.category === 'shopRetail').slice(0, 3).map((product, index) => {
                        console.log('Home page product:', product);
                        return (
                            <Link key={product.id || index} href={`/product/${product.id}`}>
                                <div className="group relative cursor-pointer">
                                    <div className="relative overflow-hidden bg-white rounded-t-[150px]">
                                        <img
                                            src={product.imageUrl || `/images/home-img${index + 4}.jpeg`}
                                            alt={product.productName || "Personal Gifts"}
                                            className="w-full h-64 object-cover group-hover:opacity-90 transition-opacity rounded-t-2xl"
                                            onError={(e) => {
                                                e.currentTarget.src = `/images/home-img${index + 4}.jpeg`;
                                            }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl"></div>
                                        <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white text-amber-600 px-6 py-2 rounded-full font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                                            SHOP NOW
                                        </button>
                                    </div>
                                    <div className="mt-4 text-center">
                                        <h3 className="text-lg font-medium text-gray-900">
                                            {product.productName || "Personal Gifts"}
                                        </h3>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>

            {/* Most Loved Gifts Section */}

            {/* Personalized Gifts Carousel */}


            {/* Opulence at Every Tier */}

            <div className="bg-white py-16">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Shop (Retail)</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mb-6">Discover our curated collections designed to impress at every price point, from thoughtful tokens to luxurious statements.</p>
                        <div className="w-20 h-1 bg-amber-500 mx-auto"></div>
                    </div>

                    {loading ? (
                        <div className="text-center py-8">
                            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600"></div>
                            <p className="mt-4 text-gray-600">Loading products...</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
                            {products.slice(0, 8).map((product, index) => (
                                <Link key={product.id || index} href={`/product/${product.id}`}>
                                    <div className="group text-center cursor-pointer">
                                        <div className="mx-auto mb-6 h-80 w-64 flex items-center justify-center relative overflow-hidden">
                                            <img
                                                src={product.imageUrl || `/images/home-img${index + 12}.jpeg`}
                                                alt={product.productName || `Product ${index + 1}`}
                                                className="absolute inset-0 w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                                                onError={(e) => {
                                                    e.currentTarget.src = `/images/home-img${index + 12}.jpeg`;
                                                }}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                                <h3 className="text-white text-xl font-bold mb-2 drop-shadow-lg">
                                                    {product.productName || `Product ${index + 1}`}
                                                </h3>
                                                {product.price && (
                                                    <button className="bg-black text-white px-6 py-2 rounded-full font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <button className="bg-black text-white px-6 py-2 text-sm font-medium transition-all transform hover:scale-105 hover:bg-amber-600 mx-auto w-40">
                                                            ₹{product.price}
                                                        </button>
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                        <div className="p-4 bg-white">
                                            <h4 className="text-lg font-semibold text-gray-900 text-center">
                                                {product.productName || `Product ${index + 1}`}
                                            </h4>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className="bg-white py-16 mt-[-70px]">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Top Selling <span className="text-red-500">Products</span></h2>
                        <div className="w-20 h-1 bg-amber-500 mx-auto"></div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {topSellingCategories.map((category, index) => (
                            <div
                                key={index}
                                className="group relative cursor-pointer rounded-lg shadow-lg overflow-hidden bg-white transform transition-all duration-300 hover:scale-105"
                                onClick={() => {
                                    setSelectedProduct(category);
                                    setShowModal(true);
                                }}
                            >
                                <img
                                    src={category.image}
                                    alt={category.name}
                                    className="w-full h-64 object-cover"
                                />
                                <div className="absolute bottom-0 left-0 right-0 bg-teal-500 text-white text-center py-3 font-semibold text-lg">
                                    {category.name}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Get A Quick Quote Now Section - Exact Screenshot Match */}
            <section className="relative bg-sky-50 py-8 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Get A Quick Quote Now</h2>
                        <p className="text-gray-600 mx-auto mb-6 whitespace-nowrap">Fill out our form, and one of the team member will quickly get back to you with a great price.</p>
                        <div className="w-20 h-1 bg-teal-500 mx-auto"></div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                        {/* Left Side: Enquiry Image */}
                        <div className="relative flex justify-center lg:justify-end">
                            <img
                                src="/images/Enquiry.png"
                                alt="One Stop Solutions For Corporate Gifting"
                                className="w-full max-w-lg h-auto object-contain"
                            />
                        </div>

                        {/* Right Side: Form */}
                        <div className="bg-gray-50 rounded-2xl p-3 lg:p-4 shadow-lg">
                            <form className="space-y-3">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-700 mb-1">Full Name *</label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full px-2 py-1 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                            placeholder="Enter your full name"
                                        />
                                    </div>
                                    
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number *</label>
                                        <input
                                            type="tel"
                                            required
                                            className="w-full px-2 py-1 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                            placeholder="Enter your mobile number"
                                        />
                                    </div>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Company Name *</label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full px-2 py-1 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                            placeholder="Enter your company name"
                                        />
                                    </div>
                                    
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Job Title *</label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full px-2 py-1 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                            placeholder="Enter your job title"
                                        />
                                    </div>
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                        placeholder="Enter your location"
                                    />
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Product Requirement *</label>
                                        <select
                                            required
                                            className="w-full px-2 py-1 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                        >
                                            <option value="NEW YEAR GIFTS" selected>NEW YEAR GIFTS</option>
                                            <option value="DIWALI GIFTS">DIWALI GIFTS</option>
                                            <option value="CORPORATE GIFTS">CORPORATE GIFTS</option>
                                            <option value="CUSTOM GIFTS">CUSTOM GIFTS</option>
                                            <option value="BULK ORDERS">BULK ORDERS</option>
                                        </select>
                                    </div>
                                    
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Product Count *</label>
                                        <select
                                            required
                                            className="w-full px-2 py-1 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                        >
                                            <option value="25 - 50" selected>25 - 50</option>
                                            <option value="1 - 25">1 - 25</option>
                                            <option value="50 - 100">50 - 100</option>
                                            <option value="100 - 250">100 - 250</option>
                                            <option value="250+">250+</option>
                                        </select>
                                    </div>
                                </div>
                                
                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        className="w-full bg-amber-700 text-white py-2 px-4 rounded-md hover:bg-amber-800 transition-colors font-semibold text-sm"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            alert('Quote request submitted successfully!');
                                        }}
                                    >
                                        SUBMIT
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Brands That Celebrate With Us Section */}
            <section className="bg-sky-50 py-12">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Brands That Celebrate With Us</h2>
                    </div>
                    
                    {/* First Row - Moving Right */}
                    <div className="relative h-40 mb-4 overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="flex animate-marquee-right">
                                <div className="flex items-center justify-center w-64 h-32 mx-4 flex-shrink-0 rounded-lg shadow-md overflow-hidden">
                                    <img src="/images/home-img12.jpeg" alt="Brand 1" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex items-center justify-center w-64 h-32 mx-4 flex-shrink-0 rounded-lg shadow-md overflow-hidden">
                                    <img src="/images/home-img-9.jpeg" alt="Brand 2" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex items-center justify-center w-64 h-32 mx-4 flex-shrink-0 rounded-lg shadow-md overflow-hidden">
                                    <img src="/images/home-img-10.jpeg" alt="Brand 3" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex items-center justify-center w-64 h-32 mx-4 flex-shrink-0 rounded-lg shadow-md overflow-hidden">
                                    <img src="/images/home-img11.jpeg" alt="Brand 4" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex items-center justify-center w-64 h-32 mx-4 flex-shrink-0 rounded-lg shadow-md overflow-hidden">
                                    <img src="/images/home-img14.jpg" alt="Brand 5" className="w-full h-full object-cover" />
                                </div>
                                {/* Duplicate for seamless loop */}
                                <div className="flex items-center justify-center w-64 h-32 mx-4 flex-shrink-0 rounded-lg shadow-md overflow-hidden">
                                    <img src="/images/home-img12.jpeg" alt="Brand 1" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex items-center justify-center w-64 h-32 mx-4 flex-shrink-0 rounded-lg shadow-md overflow-hidden">
                                    <img src="/images/home-img-9.jpeg" alt="Brand 2" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex items-center justify-center w-64 h-32 mx-4 flex-shrink-0 rounded-lg shadow-md overflow-hidden">
                                    <img src="/images/home-img-10.jpeg" alt="Brand 3" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex items-center justify-center w-64 h-32 mx-4 flex-shrink-0 rounded-lg shadow-md overflow-hidden">
                                    <img src="/images/home-img11.jpeg" alt="Brand 4" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex items-center justify-center w-64 h-32 mx-4 flex-shrink-0 rounded-lg shadow-md overflow-hidden">
                                    <img src="/images/home-img14.jpg" alt="Brand 5" className="w-full h-full object-cover" />
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Second Row - Moving Left */}
                    <div className="relative h-40 overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="flex animate-marquee-left">
                                <div className="flex items-center justify-center w-64 h-32 mx-4 flex-shrink-0 rounded-lg shadow-md overflow-hidden">
                                    <img src="/images/home-img17.jpg" alt="Brand 6" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex items-center justify-center w-64 h-32 mx-4 flex-shrink-0 rounded-lg shadow-md overflow-hidden">
                                    <img src="/images/home-img18.jpg" alt="Brand 7" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex items-center justify-center w-64 h-32 mx-4 flex-shrink-0 rounded-lg shadow-md overflow-hidden">
                                    <img src="/images/home-img19.jpg" alt="Brand 8" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex items-center justify-center w-64 h-32 mx-4 flex-shrink-0 rounded-lg shadow-md overflow-hidden">
                                    <img src="/images/home-img20.jpg" alt="Brand 9" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex items-center justify-center w-64 h-32 mx-4 flex-shrink-0 rounded-lg shadow-md overflow-hidden">
                                    <img src="/images/home-img21.jpg" alt="Brand 10" className="w-full h-full object-cover" />
                                </div>
                                {/* Duplicate for seamless loop */}
                                <div className="flex items-center justify-center w-64 h-32 mx-4 flex-shrink-0 rounded-lg shadow-md overflow-hidden">
                                    <img src="/images/home-img17.jpg" alt="Brand 6" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex items-center justify-center w-64 h-32 mx-4 flex-shrink-0 rounded-lg shadow-md overflow-hidden">
                                    <img src="/images/home-img18.jpg" alt="Brand 7" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex items-center justify-center w-64 h-32 mx-4 flex-shrink-0 rounded-lg shadow-md overflow-hidden">
                                    <img src="/images/home-img19.jpg" alt="Brand 8" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex items-center justify-center w-64 h-32 mx-4 flex-shrink-0 rounded-lg shadow-md overflow-hidden">
                                    <img src="/images/home-img20.jpg" alt="Brand 9" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex items-center justify-center w-64 h-32 mx-4 flex-shrink-0 rounded-lg shadow-md overflow-hidden">
                                    <img src="/images/home-img21.jpg" alt="Brand 10" className="w-full h-full object-cover" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <style jsx>{`
                @keyframes marquee-right {
                    0% { transform: translateX(0); }
                    10% { transform: translateX(0); }
                    20% { transform: translateX(-288px); }
                    30% { transform: translateX(-288px); }
                    40% { transform: translateX(-576px); }
                    50% { transform: translateX(-576px); }
                    60% { transform: translateX(-864px); }
                    70% { transform: translateX(-864px); }
                    80% { transform: translateX(-1152px); }
                    90% { transform: translateX(-1152px); }
                    100% { transform: translateX(-1440px); }
                }
                
                @keyframes marquee-left {
                    0% { transform: translateX(-1440px); }
                    10% { transform: translateX(-1440px); }
                    20% { transform: translateX(-1152px); }
                    30% { transform: translateX(-1152px); }
                    40% { transform: translateX(-864px); }
                    50% { transform: translateX(-864px); }
                    60% { transform: translateX(-576px); }
                    70% { transform: translateX(-576px); }
                    80% { transform: translateX(-288px); }
                    90% { transform: translateX(-288px); }
                    100% { transform: translateX(0); }
                }
                
                .animate-marquee-right {
                    animation: marquee-right 25s linear infinite;
                }
                
                .animate-marquee-left {
                    animation: marquee-left 25s linear infinite;
                }
            `}</style>


            <section className="relative bg-white py-16 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Left Image */}
                    <div className="relative overflow-hidden  group animate-fadeInLeft">
                        <img
                            src="/images/home-img17.jpg" // replace with your image path
                            alt="Gift Box"
                            width={700}
                            height={500}
                            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                        />
                    </div>

                    {/* Right Content */}
                    <div className="relative animate-fadeInRight">
                        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
                            Not sure what to gift?
                        </h2>

                        <h3 className="text-xl md:text-2xl font-medium text-amber-700 mb-6">
                            Answer a few questions and find the perfect match!
                        </h3>

                        <p className="text-gray-600 leading-7 max-w-xl mb-8">
                            Let us guide you to the perfect gift! Answer a few quick questions,
                            and we'll curate a selection tailored to your recipient and occasion.
                        </p>

                        <button className="inline-flex items-center gap-2 bg-[#786C3B] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#786C3B] transition-all duration-300 group">
                            Start a Quiz
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </section>

            {/* Get A Quick Quote Now Section */}
            <section className="relative bg-[#F5F5DC] py-16 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Left Content */}
                    <div className="relative animate-fadeInLeft">
                        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
                            Get A Quick Quote Now
                        </h2>

                        <h3 className="text-xl md:text-2xl font-medium text-[#964B00] mb-6">
                            Custom orders and bulk inquiries welcome!
                        </h3>

                        <p className="text-gray-600 leading-7 max-w-xl mb-8">
                            Need custom branding, bulk orders, or special packaging? Get in touch with our team
                            for competitive pricing and personalized service tailored to your requirements.
                        </p>

                        <button className="inline-flex items-center gap-2 bg-[#786C3B] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#786C3B] transition-all duration-300 group">
                            Get Quote
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    {/* Right Image */}
                    <div className="relative overflow-hidden  group animate-fadeInRight">
                        <img
                            src="/images/home-img18.jpg" // replace with your image path
                            alt="Quote"
                            width={700}
                            height={500}
                            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                </div>
            </section>



            <main className="w-full bg-[#fdfaf6] py-16">
                <div className="max-w-7xl mx-auto px-4">

                    {/* Heading */}
                    <div className="text-center mb-12">
                        <h1 className="text-2xl md:text-3xl font-serif text-[#b58b5d]">
                            Elegant Gifts for Every Celebration
                        </h1>
                        <p className="mt-3 text-sm md:text-base text-[#8c6f55] max-w-3xl mx-auto">
                            Explore premium gift hampers thoughtfully curated to suit every
                            occasion – with gourmet delights, elegant packaging, and a personal
                            touch that makes every gift memorable.
                        </p>
                    </div>

                    {/* Grid Section */}
                    <GiftsGrid />

                </div>
            </main>

            {/* Product Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-transparent backdrop-blur-lg flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-hidden">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-6">
                                <img src="/images/WeMee-logo.png" alt="WeMee Logo" className="h-10" />
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
                                >
                                    ×
                                </button>
                            </div>

                            <form className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                                        <input
                                            type="text"
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                            placeholder="Enter your full name"
                                        />
                                    </div>
                                    
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number *</label>
                                        <input
                                            type="text"
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                            placeholder="Enter your mobile number"
                                        />
                                    </div>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Company Name *</label>
                                        <input
                                            type="text"
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                            placeholder="Enter your company name"
                                        />
                                    </div>
                                    
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Job Title *</label>
                                        <input
                                            type="text"
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                            placeholder="Enter your job title"
                                        />
                                    </div>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
                                        <input
                                            type="text"
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                            placeholder="Enter your location"
                                        />
                                    </div>
                                    
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Product Requirement *</label>
                                        <select
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                        >
                                            <option value="">Select product requirement</option>
                                            <option value="custom">Custom Design</option>
                                            <option value="bulk">Bulk Order</option>
                                            <option value="standard">Standard Product</option>
                                        </select>
                                    </div>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Product Count *</label>
                                        <select
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                        >
                                            <option value="">Select product count</option>
                                            <option value="1-10">1-10 pieces</option>
                                            <option value="11-50">11-50 pieces</option>
                                            <option value="51-100">51-100 pieces</option>
                                            <option value="100+">100+ pieces</option>
                                        </select>
                                    </div>
                                    
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                        <textarea
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                            rows={3}
                                            placeholder="Enter your message..."
                                        ></textarea>
                                    </div>
                                </div>
                                
                                <div className="flex gap-3">
                                    <button
                                        type="submit"
                                        className="flex-1 bg-teal-600 text-white py-2 px-4 rounded-md hover:bg-teal-700 transition-colors font-medium"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            alert('Form submitted successfully!');
                                            setShowModal(false);
                                        }}
                                    >
                                        SUBMIT
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Hero;