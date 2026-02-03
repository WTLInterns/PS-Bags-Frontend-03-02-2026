// app/components/Navbar/page.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { FiSearch, FiHeart, FiUser, FiTruck, FiShoppingBag, FiChevronDown, FiChevronUp, FiLogOut, FiSettings, FiPackage, FiMenu, FiX } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import LoginForm from '../LoginForm/page';

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(pathname === '/corporate-gifts' ? 'corporate' : 'personal');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Check if user is logged in on component mount
  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      console.log('Click outside detected', activeDropdown);
      if (activeDropdown && dropdownRefs.current[activeDropdown]) {
        const dropdownElement = dropdownRefs.current[activeDropdown];
        if (dropdownElement && !dropdownElement.contains(event.target as Node)) {
          console.log('Closing dropdown due to outside click');
          setActiveDropdown(null);
        }
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [activeDropdown]);

  const toggleDropdown = (name: string) => {
    console.log('toggleDropdown called with:', name, 'current activeDropdown:', activeDropdown);
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const handleSignOut = () => {
    console.log('handleSignOut called');
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    setActiveDropdown(null);
    
    // Show login modal immediately after sign out
    setIsLoginModalOpen(true);
  };

  const handleMyOrders = () => {
    console.log('Desktop My Orders clicked');
    setActiveDropdown(null);
    router.push('/my-orders');
  };

  const handleAccountSettings = () => {
    console.log('Desktop Account Settings clicked');
    setActiveDropdown(null);
    router.push('/account-settings');
  };

  const handleLoginSuccess = (userData: any) => {
    setUser(userData);
    setIsLoginModalOpen(false);
  };

  return (
    <div className="w-full font-sans">
      {/* Top Announcement Bar */}
      <div className="bg-teal-900 text-white text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <span>We do Bulk & Corporate Gifting too</span>
            <Link href="/corporate-gifts" className="ml-2 font-semibold underline">Enquire Now</Link>
          </div>
          <div className="flex items-center gap-2 cursor-pointer hover:text-red-600 transition">
            <FiTruck className="w-4 h-4" />
            <span className="text-sm font-medium">Track your order</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-amber-50 px-4 sm:px-6 py-3">
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <img 
                src="/images/logo.png" 
                alt="B BOXUP Luxury Gifting" 
                className="h-8 w-auto cursor-pointer hover:opacity-80 transition-opacity"
              />
            </Link>
          </div>
          
          {/* Tabs */}
          <div className="flex items-center space-x-1 mx-6">
            <Link 
              href="/"
              onClick={() => setActiveTab('personal')}
              className={`flex items-center px-4 py-1.5 rounded-l-md text-sm font-medium ${
                activeTab === 'personal' 
                  ? 'bg-amber-900 text-white' 
                  : 'bg-white text-amber-900 border border-amber-200'
              }`}
            >
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
              Personal Gifts
            </Link>
            <Link 
              href="/corporate-gifts"
              onClick={() => setActiveTab('corporate')}
              className={`flex items-center px-4 py-1.5 text-sm font-medium border-t border-b border-amber-200 ${
                activeTab === 'corporate' 
                  ? 'bg-amber-900 text-white' 
                  : 'bg-white text-amber-900'
              }`}
            >
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Corporate Gifts
            </Link>
            <Link 
              href="/wholesale"
              onClick={() => setActiveTab('wholesale')}
              className={`flex items-center px-4 py-1.5 rounded-r-md text-sm font-medium ${
                activeTab === 'wholesale' 
                  ? 'bg-amber-900 text-white' 
                  : 'bg-white text-amber-900 border border-amber-200 border-l-0'
              }`}
            >
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              Wholesale / Distributor
            </Link>
          </div>
          
          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for gifts"
                className="w-full py-2 pl-4 pr-10 text-sm border border-amber-200 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <FiSearch className="absolute right-3 top-2.5 text-amber-400" />
            </div>
          </div>
          
          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button className="text-amber-900 hover:text-amber-700">
              <FiHeart size={20} />
            </button>
            
            {/* User Icon - Show dropdown if logged in, login modal if not */}
            <div className="relative z-50" ref={(el) => dropdownRefs.current['user'] = el}>
              {user ? (
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    console.log('User button clicked');
                    toggleDropdown('user');
                  }}
                  className="text-amber-900 hover:text-amber-700 flex items-center gap-1"
                >
                  <FiUser size={20} />
                  <FiChevronDown size={12} className={activeDropdown === 'user' ? 'rotate-180' : ''} />
                </button>
              ) : (
                <button 
                  onClick={() => setIsLoginModalOpen(true)}
                  className="text-amber-900 hover:text-amber-700"
                >
                  <FiUser size={20} />
                </button>
              )}
              
              {/* User Dropdown */}
              {user && activeDropdown === 'user' && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-[9999]">
                  <div className="px-4 py-2 border-b border-gray-200">
                    <p className="text-sm font-medium text-gray-900">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                  <button 
                    onClick={() => {
                      console.log('Desktop My Orders clicked');
                      setActiveDropdown(null);
                      router.push('/my-orders');
                    }}
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors text-left"
                  >
                    <FiPackage className="mr-2" size={16} />
                    My Orders
                  </button>
                  <button 
                    onClick={() => {
                      console.log('Desktop Account Settings clicked');
                      setActiveDropdown(null);
                      router.push('/account-settings');
                    }}
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors text-left"
                  >
                    <FiSettings className="mr-2" size={16} />
                    Account Settings
                  </button>
                  <button 
                    onClick={() => {
                      console.log('Desktop Sign Out clicked');
                      handleSignOut();
                    }}
                    className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors text-left"
                  >
                    <FiLogOut className="mr-2" size={16} />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
            
            <Link href="/cart" className="text-amber-900 hover:text-amber-700">
              <FiShoppingBag size={20} />
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <img 
                src="/images/logo.png" 
                alt="B BOXUP Luxury Gifting" 
                className="h-8 w-auto cursor-pointer hover:opacity-80 transition-opacity"
              />
            </Link>
          </div>

          {/* Mobile Icons */}
          <div className="flex items-center space-x-4">
            <Link href="/cart" className="text-amber-900 hover:text-amber-700">
              <FiShoppingBag size={20} />
            </Link>
            
            {/* User Icon for Mobile */}
            <div className="relative" ref={(el) => dropdownRefs.current['user'] = el}>
              {user ? (
                <button 
                  onClick={() => toggleDropdown('user')}
                  className="text-amber-900 hover:text-amber-700 flex items-center gap-1"
                >
                  <FiUser size={20} />
                  <FiChevronDown size={12} className={activeDropdown === 'user' ? 'rotate-180' : ''} />
                </button>
              ) : (
                <button 
                  onClick={() => setIsLoginModalOpen(true)}
                  className="text-amber-900 hover:text-amber-700"
                >
                  <FiUser size={20} />
                </button>
              )}
              
              {/* User Dropdown for Mobile */}
              {user && activeDropdown === 'user' && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50 pointer-events-auto">
                  <div className="px-4 py-2 border-b border-gray-200">
                    <p className="text-sm font-medium text-gray-900">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                  <Link 
                    href="/my-orders"
                    onClick={() => {
                      console.log('Mobile My Orders Link clicked');
                      setActiveDropdown(null);
                    }}
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors pointer-events-auto"
                  >
                    <FiPackage className="mr-2" size={16} />
                    My Orders
                  </Link>
                  <Link 
                    href="/account-settings"
                    onClick={() => {
                      console.log('Mobile Account Settings Link clicked');
                      setActiveDropdown(null);
                    }}
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors pointer-events-auto"
                  >
                    <FiSettings className="mr-2" size={16} />
                    Account Settings
                  </Link>
                  <button 
                    onClick={() => {
                      console.log('Mobile Sign Out button clicked');
                      handleSignOut();
                    }}
                    className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors pointer-events-auto"
                  >
                    <FiLogOut className="mr-2" size={16} />
                    Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Hamburger Menu */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-amber-900 hover:text-amber-700"
            >
              {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 bg-white rounded-lg shadow-lg border border-gray-200 p-4">
            {/* Mobile Search */}
            <div className="mb-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for gifts"
                  className="w-full py-2 pl-4 pr-10 text-sm border border-amber-200 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <FiSearch className="absolute right-3 top-2.5 text-amber-400" />
              </div>
            </div>

            {/* Mobile Tabs */}
            <div className="space-y-2">
              <Link 
                href="/"
                onClick={() => {
                  setActiveTab('personal');
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center w-full px-4 py-3 rounded-lg text-sm font-medium ${
                  activeTab === 'personal' 
                    ? 'bg-amber-900 text-white' 
                    : 'bg-gray-100 text-amber-900 hover:bg-gray-200'
                }`}
              >
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
                Personal Gifts
              </Link>
              <Link 
                href="/corporate-gifts"
                onClick={() => {
                  setActiveTab('corporate');
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center w-full px-4 py-3 rounded-lg text-sm font-medium ${
                  activeTab === 'corporate' 
                    ? 'bg-amber-900 text-white' 
                    : 'bg-gray-100 text-amber-900 hover:bg-gray-200'
                }`}
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Corporate Gifts
              </Link>
              <Link 
                href="/wholesale"
                onClick={() => {
                  setActiveTab('wholesale');
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center w-full px-4 py-3 rounded-lg text-sm font-medium ${
                  activeTab === 'wholesale' 
                    ? 'bg-amber-900 text-white' 
                    : 'bg-gray-100 text-amber-900 hover:bg-gray-200'
                }`}
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
                Wholesale / Distributor
              </Link>
            </div>

            {/* Mobile Heart Icon */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <button className="flex items-center w-full px-4 py-3 text-amber-900 hover:bg-gray-100 rounded-lg transition-colors">
                <FiHeart size={20} className="mr-3" />
                <span className="text-sm font-medium">Wishlist</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* WhatsApp Float Button */}
      <div className="fixed bottom-6 right-6 bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition-colors">
        <FaWhatsapp size={24} />
      </div>

      {/* Login Form Modal */}
      <LoginForm 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
};

export default Navbar;
