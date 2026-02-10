'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar/page';
import React, { useState, useEffect } from 'react';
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

export default function CorporateGifts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [latestProducts, setLatestProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
    fetchLatestProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/proxy/public/getProductByCategory?category=corporateGifts');
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching corporate gifts:', error);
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
  return (
    <div className="bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px]">
        <Image
          src="/images/home-img14.jpg"
          alt="Corporate Gifting"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40 flex items-center">
          <div className="max-w-7xl mx-auto px-4 text-white text-center w-full">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Corporate Gifting</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Thoughtful gifting solutions for businesses that make lasting impressions
            </p>
          </div>
        </div>
      </section>

      {/* Corporate Product Grid Section */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">CORPORATE GIFTING SOLUTIONS</h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {latestProducts.filter(product => product.category === 'corporateGifts').slice(0, 3).map((product, index) => (
            <Link key={product.id || index} href={`/product/${product.id}`}>
              <div className="group relative cursor-pointer">
                <div className="relative overflow-hidden bg-white rounded-t-[150px]">
                  <img
                    src={product.imageUrl || `/images/home-img${4 + index}.jpeg`}
                    alt={product.productName || "Corporate Gift"}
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
                  <h3 className="text-lg font-medium text-gray-900">
                    {product.productName || "Corporate Gift"}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

     

      {/* Corporate Gift Collections */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Corporate Gift Collections
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-6">
              Explore our curated selection of premium corporate gifts
            </p>
            <div className="w-20 h-1 bg-amber-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {loading ? (
              <div className="col-span-full text-center py-8">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600"></div>
                <p className="mt-4 text-gray-600">Loading corporate gifts...</p>
              </div>
            ) : products.length > 0 ? (
              products.slice(0, 8).map((product, index) => (
                <Link key={product.id || index} href={`/product/${product.id}`}>
                  <div className="group text-center cursor-pointer">
                    <div className="mx-auto mb-4 h-48 w-48 flex items-center justify-center relative overflow-hidden">
                      <img
                        src={product.imageUrl || `/images/home-img${index <= 2 ? index + 4 : index + 10}.jpg`}
                        alt={product.productName || `Corporate Gift ${index + 1}`}
                        className="absolute inset-0 w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                        onError={(e) => {
                          e.currentTarget.src = `/images/home-img${index <= 2 ? index + 4 : index + 10}.jpg`;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                        <h3 className="text-white text-sm font-bold mb-1 drop-shadow-lg">
                          {product.productName || `Product ${index + 1}`}
                        </h3>
                        {product.price && (
                          <button className="bg-black text-white px-4 py-1 text-xs font-medium transition-all transform hover:scale-105 hover:bg-amber-600 mx-auto w-20">
                            ₹{product.price}
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="p-3 bg-white">
                      <h4 className="text-sm font-semibold text-gray-900">
                        {product.productName || `Product ${index + 1}`}
                      </h4>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="col-span-full text-center py-8">
                <p className="text-gray-600">No corporate gifts available at the moment.</p>
              </div>
            )}
          </div>
        </div>
      </section>


       {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Corporate Gifts?
            </h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Custom Branding',
                description: 'Personalized with your company logo and message',
                icon: '🎁'
              },
              {
                title: 'Premium Quality',
                description: 'Carefully curated selection of high-end gifts',
                icon: '✨'
              },
              {
                title: 'Nationwide Delivery',
                description: 'Seamless delivery across India',
                icon: '🚚'
              }
            ].map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-sm text-center">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-amber-50 py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Elevate Your Corporate Gifting?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Contact our corporate gifting specialists for personalized solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-amber-600 text-white px-8 py-3 rounded-full font-medium hover:bg-amber-700 transition-colors">
              Request a Quote
            </button>
            <button className="border-2 border-gray-900 px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors">
              Chat with Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
