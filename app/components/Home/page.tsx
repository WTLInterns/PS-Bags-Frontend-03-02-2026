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

    useEffect(() => {
        fetchProducts();
        fetchLatestProducts();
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



            {/* Carousel Section */}
            <div className="w-full h-[400px] sm:h-[450px] md:h-[500px] lg:h-[550px]">
                <Swiper
                    spaceBetween={30}
                    centeredSlides={true}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    pagination={{
                        clickable: true,
                    }}
                    navigation={true}
                    modules={[Autoplay, Pagination, Navigation]}
                    className="w-full h-full"
                >
                    {slides.map((slide) => (
                        <SwiperSlide key={slide.id} className="relative">
                            <div className="w-full h-full">
                                <img
                                    src={slide.image}
                                    alt={slide.alt}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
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
                                        src={product.imageUrl || `/images/home-img${4 + index}.jpeg`}
                                        alt={product.productName || "Personal Gifts"}
                                        className="w-full h-64 object-cover group-hover:opacity-90 transition-opacity rounded-t-2xl"
                                        onError={(e) => {
                                            e.currentTarget.src = `/images/home-img${4 + index}.jpeg`;
                                        }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl"></div>
                                    <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white text-amber-600 px-6 py-2 rounded-full font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                                        SHOP NOW
                                    </button>
                                </div>
                                <div className="mt-4 text-center">
                                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                                        {product.productName || "Personal Gifts"}
                                    </h3>
                                    {product.price && (
                                        <div className="flex justify-center items-center mb-2">
                                            <span className="text-amber-600 font-bold text-lg">₹{product.price}</span>
                                            {product.originalPrice && (
                                                <span className="text-gray-500 line-through text-sm ml-2">₹{product.originalPrice}</span>
                                            )}
                                        </div>
                                    )}
                                    {product.discount && (
                                        <div className="flex justify-center items-center mb-2">
                                            <span className="text-green-600 font-semibold text-sm">{product.discount}% OFF</span>
                                        </div>
                                    )}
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
                                                src={product.imageUrl || `/images/home-img-${9 + index}.jpeg`}
                                                alt={product.productName || `Product ${index + 1}`}
                                                className="absolute inset-0 w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                                                onError={(e) => {
                                                    e.currentTarget.src = `/images/home-img-${9 + index}.jpeg`;
                                                }}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                                <h3 className="text-white text-xl font-bold mb-2 drop-shadow-lg">
                                                    {product.productName || `Product ${index + 1}`}
                                                </h3>
                                                {product.price && (
                                                    <button className="bg-black text-white px-6 py-2 text-sm font-medium transition-all transform hover:scale-105 hover:bg-amber-600 mx-auto w-40">
                                                        ₹{product.price}
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                        <div className="p-4 bg-white">
                                            <h4 className="text-lg font-semibold text-gray-900 mb-2">
                                                {product.productName || `Product ${index + 1}`}
                                            </h4>
                                            {product.price && (
                                                <div className="flex justify-center items-center mb-2">
                                                    <span className="text-amber-600 font-bold text-lg">₹{product.price}</span>
                                                    {product.originalPrice && (
                                                        <span className="text-gray-500 line-through text-sm ml-2">₹{product.originalPrice}</span>
                                                    )}
                                                </div>
                                            )}
                                            {product.rating && (
                                                <div className="flex items-center justify-center mb-2">
                                                    <div className="flex text-amber-400">
                                                        {'★'.repeat(Math.floor(product.rating))}
                                                    </div>
                                                    <span className="text-gray-500 text-sm ml-2">({product.rating})</span>
                                                </div>
                                            )}
                                            {product.description && (
                                                <p className="text-gray-600 text-sm text-center">
                                                    {product.description}
                                                </p>
                                            )}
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

                    {/* Heading */}
                   
                  
                </div>
            </div>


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
                            and we’ll curate a selection tailored to your recipient and occasion.
                        </p>

                        <button className="inline-flex items-center gap-2 bg-amber-700 text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-amber-800 transition-all duration-300 group">
                            Start a Quiz
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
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


        </div>





    );
};

export default Hero;