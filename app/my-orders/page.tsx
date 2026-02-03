'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Package, Calendar, Truck, CheckCircle, XCircle, ShoppingBag, Clock, MapPin } from 'lucide-react';

interface OrderItem {
  id: string;
  productId: number;
  productName: string;
  productImage: string;
  quantity: number;
  price: number;
  size: string;
}

interface Order {
  id: string;
  orderDate: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  totalAmount: number;
  items: OrderItem[];
  deliveryAddress: {
    name: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
}

export default function MyOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load orders from localStorage or API
    const loadOrders = () => {
      // Check if we have recent checkout data to show as order
      const buyNowData = localStorage.getItem('buyNowData');
      const existingOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
      
      let allOrders: Order[] = [...existingOrders];
      
      // If there's recent buyNow data, create a new order
      if (buyNowData) {
        try {
          const checkoutData = JSON.parse(buyNowData);
          const newOrder: Order = {
            id: `ORD-${Date.now()}`,
            orderDate: new Date().toISOString(),
            status: 'pending',
            totalAmount: parseInt(checkoutData.price) + 40 + Math.round(parseInt(checkoutData.price) * 0.18),
            items: [{
              id: checkoutData.productId.toString(),
              productId: checkoutData.productId,
              productName: checkoutData.productName,
              productImage: checkoutData.imageUrl,
              quantity: checkoutData.quantity,
              price: parseInt(checkoutData.price),
              size: checkoutData.size || 'Standard'
            }],
            deliveryAddress: {
              name: 'Home',
              street: '123 Main Street',
              city: 'Mumbai',
              state: 'Maharashtra',
              zipCode: '400001'
            }
          };
          
          allOrders.unshift(newOrder);
          localStorage.setItem('userOrders', JSON.stringify(allOrders));
          localStorage.removeItem('buyNowData');
        } catch (error) {
          console.error('Error creating order from checkout data:', error);
        }
      }
      
      // If no orders, show some demo orders
      if (allOrders.length === 0) {
        allOrders = [
          {
            id: 'ORD-001',
            orderDate: '2024-01-15T10:30:00Z',
            status: 'delivered',
            totalAmount: 2599,
            items: [{
              id: '1',
              productId: 1,
              productName: 'Luxury Gift Box',
              productImage: '/images/gift-box-1.jpg',
              quantity: 2,
              price: 1299,
              size: 'Medium'
            }],
            deliveryAddress: {
              name: 'Home',
              street: '123 Main Street',
              city: 'Mumbai',
              state: 'Maharashtra',
              zipCode: '400001'
            }
          },
          {
            id: 'ORD-002',
            orderDate: '2024-01-20T14:15:00Z',
            status: 'shipped',
            totalAmount: 1299,
            items: [{
              id: '2',
              productId: 2,
              productName: 'Premium Gift Hamper',
              productImage: '/images/gift-hamper-1.jpg',
              quantity: 1,
              price: 1299,
              size: 'Large'
            }],
            deliveryAddress: {
              name: 'Office',
              street: '456 Business Avenue',
              city: 'Mumbai',
              state: 'Maharashtra',
              zipCode: '400002'
            }
          }
        ];
      }
      
      setOrders(allOrders);
      setLoading(false);
    };
    
    loadOrders();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'text-green-600 bg-green-100';
      case 'shipped':
        return 'text-blue-600 bg-blue-100';
      case 'processing':
        return 'text-yellow-600 bg-yellow-100';
      case 'pending':
        return 'text-gray-600 bg-gray-100';
      case 'cancelled':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-4 h-4" />;
      case 'shipped':
        return <Truck className="w-4 h-4" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Package className="w-4 h-4" />;
    }
  };

  const getStepperSteps = (status: string) => {
    const steps = [
      { key: 'pending', label: 'Order Placed', icon: <ShoppingBag className="w-4 h-4" />, completed: true },
      { key: 'processing', label: 'Processing', icon: <Clock className="w-4 h-4" />, completed: ['processing', 'shipped', 'delivered'].includes(status) },
      { key: 'shipped', label: 'Shipped', icon: <Truck className="w-4 h-4" />, completed: ['shipped', 'delivered'].includes(status) },
      { key: 'delivered', label: 'Delivered', icon: <CheckCircle className="w-4 h-4" />, completed: status === 'delivered' }
    ];
    
    if (status === 'cancelled') {
      return [
        { key: 'pending', label: 'Order Placed', icon: <ShoppingBag className="w-4 h-4" />, completed: true },
        { key: 'cancelled', label: 'Cancelled', icon: <XCircle className="w-4 h-4" />, completed: true, isCancelled: true }
      ];
    }
    
    return steps;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
          <p className="mt-4 text-gray-600">Loading your orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div>
            <h1 className="text-3xl font-bold text-black tracking-tight">My Orders</h1>
            <p className="mt-2 text-sm text-gray-600">Track your orders and view order history</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {orders.length === 0 ? (
          <div className="bg-white shadow-xl rounded-2xl p-12 text-center border border-gray-200">
            <h2 className="text-2xl font-bold text-black mb-3">No Orders Yet</h2>
            <p className="text-gray-600 mb-8 text-lg">You haven't placed any orders yet. Start shopping to see your orders here.</p>
            <Link 
              href="/" 
              className="inline-flex items-center px-6 py-3 border border-gray-300 text-black rounded-lg hover:bg-gray-50 transition-all duration-200"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Orders List */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-black">Recent Orders</h3>
              
              {orders.map((order) => (
                <div key={order.id} className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-200">
                  {/* Order Header */}
                  <div className="border-b border-gray-200 px-6 py-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-black">Order #{order.id}</h3>
                        <div className="flex items-center text-gray-600 text-sm mt-1">
                          {new Date(order.orderDate).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </div>
                      </div>
                      <div className={`px-4 py-2 rounded-full text-sm font-semibold border ${
                        order.status === 'delivered' 
                          ? 'border-green-500 text-green-700 bg-green-50' 
                          : order.status === 'shipped'
                          ? 'border-blue-500 text-blue-700 bg-blue-50'
                          : order.status === 'processing'
                          ? 'border-yellow-500 text-yellow-700 bg-yellow-50'
                          : order.status === 'cancelled'
                          ? 'border-red-500 text-red-700 bg-red-50'
                          : 'border-gray-500 text-gray-700 bg-gray-50'
                      }`}>
                        <span className="capitalize">{order.status}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Order Content */}
                  <div className="p-6">
                    {/* Stepper Progress */}
                    <div className="mb-8">
                      <div className="flex items-center justify-between">
                        {getStepperSteps(order.status).map((step, index) => (
                          <div key={step.key} className="flex items-center flex-1">
                            <div className="flex flex-col items-center">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                step.completed 
                                  ? step.isCancelled 
                                    ? 'bg-red-100 text-red-600 border-2 border-red-500'
                                    : 'bg-green-100 text-green-600 border-2 border-green-500'
                                  : 'bg-gray-100 text-gray-400 border-2 border-gray-300'
                              }`}>
                                {step.icon}
                              </div>
                              <span className={`text-xs mt-2 text-center ${
                                step.completed 
                                  ? step.isCancelled 
                                    ? 'text-red-600 font-medium'
                                    : 'text-green-600 font-medium'
                                  : 'text-gray-400'
                              }`}>
                                {step.label}
                              </span>
                            </div>
                            {index < getStepperSteps(order.status).length - 1 && (
                              <div className={`flex-1 h-0.5 mx-2 ${
                                step.completed && !step.isCancelled ? 'bg-green-500' : 'bg-gray-300'
                              }`}></div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="space-y-4 mb-6">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                          <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                            <img 
                              src={item.productImage} 
                              alt={item.productName}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-black">{item.productName}</h4>
                            <p className="text-sm text-gray-600">Size: {item.size} | Quantity: {item.quantity}</p>
                            <p className="text-sm font-medium text-black mt-1">₹{item.price.toLocaleString()}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-600">Total</p>
                            <p className="text-lg font-bold text-black">₹{(item.price * item.quantity).toLocaleString()}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Delivery Address */}
                    <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-start space-x-3">
                        <MapPin className="w-5 h-5 text-gray-600 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-black mb-1">Delivery Address</h4>
                          <p className="text-sm text-gray-600">
                            {order.deliveryAddress.name}<br />
                            {order.deliveryAddress.street}<br />
                            {order.deliveryAddress.city}, {order.deliveryAddress.state} {order.deliveryAddress.zipCode}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Order Summary and Actions */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between border-t border-gray-200 pt-6">
                      <div className="mb-4 md:mb-0">
                        <p className="text-sm text-gray-600">Order Total</p>
                        <p className="text-2xl font-bold text-black">₹{order.totalAmount.toLocaleString()}</p>
                      </div>
                      
                      <div className="flex space-x-3">
                        <button className="px-4 py-2 border border-gray-300 text-black rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium">
                          View Details
                        </button>
                        {order.status === 'delivered' && (
                          <button className="px-4 py-2 border border-gray-300 text-black rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium">
                            Buy Again
                          </button>
                        )}
                        {order.status === 'shipped' && (
                          <button className="px-4 py-2 border border-gray-300 text-black rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium">
                            Track Order
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
