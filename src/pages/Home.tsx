import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Star, Package, Users, Heart, ArrowRight, Mail, MapPin, Phone, Check } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  stock_quantity: number;
}

interface HomeProps {
  onViewCatalog: () => void;
  onSignIn: () => void;
}

export default function Home({ onViewCatalog, onSignIn }: HomeProps) {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  const loadFeaturedProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .limit(6)
        .order('name');

      if (error) throw error;
      setFeaturedProducts(data || []);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const reviews = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      clinic: 'Central Medical Clinic',
      rating: 5,
      text: 'Outstanding service and product quality. The ordering process is seamless and delivery is always on time.',
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      clinic: 'City Hospital',
      rating: 5,
      text: 'Excellent variety of medical supplies. Great prices and reliable customer support. Highly recommended!',
    },
    {
      id: 3,
      name: 'Dr. Emily Rodriguez',
      clinic: 'Rivera Family Practice',
      rating: 5,
      text: 'MediSupply Pro has become our primary supplier. Consistent quality and fast delivery make them our trusted partner.',
    },
  ];

  const features = [
    {
      icon: Package,
      title: 'Wide Selection',
      description: 'Comprehensive range of medical supplies across all categories',
    },
    {
      icon: Heart,
      title: 'Quality Assured',
      description: 'All products meet international medical standards',
    },
    {
      icon: Users,
      title: 'Expert Support',
      description: 'Dedicated support team to assist with your needs',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Package className="w-8 h-8 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">MediSupply Pro</h1>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={onViewCatalog}
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                Browse Catalog
              </button>
              <button
                onClick={onSignIn}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </nav>

      <header className="bg-gradient-to-br from-blue-600 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="text-5xl font-bold mb-6">Medical Supplies for Healthcare Professionals</h2>
            <p className="text-xl text-blue-100 mb-8">
              Quality medical equipment and supplies delivered directly to your clinic. Trusted by healthcare professionals nationwide.
            </p>
            <div className="flex gap-4">
              <button
                onClick={onViewCatalog}
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center gap-2"
              >
                Browse Products
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={onSignIn}
                className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
              >
                Create Account
              </button>
            </div>
          </div>
        </div>
      </header>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">Why Choose MediSupply Pro</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-white rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow">
                  <Icon className="w-12 h-12 text-blue-600 mb-4" />
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h4>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <h3 className="text-3xl font-bold text-gray-900">Featured Products</h3>
            <button
              onClick={onViewCatalog}
              className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2"
            >
              View All Products
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                    <Package className="w-20 h-20 text-blue-400" />
                  </div>
                  <div className="p-5">
                    <div className="mb-2">
                      <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded">
                        {product.category}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{product.name}</h4>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
                      <span
                        className={`text-sm font-medium ${
                          product.stock_quantity > 0 ? 'text-green-600' : 'text-red-600'
                        }`}
                      >
                        {product.stock_quantity > 0 ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </div>
                    <button
                      onClick={onSignIn}
                      className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                    >
                      Sign In to Order
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">What Healthcare Professionals Say</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white rounded-lg p-8 shadow-md">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">{review.text}</p>
                <div>
                  <p className="font-semibold text-gray-900">{review.name}</p>
                  <p className="text-sm text-gray-600">{review.clinic}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">About MediSupply Pro</h3>
          <div className="bg-white rounded-lg shadow-md p-12 mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h4 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h4>
                <p className="text-gray-700 leading-relaxed mb-6">
                  MediSupply Pro is dedicated to providing healthcare professionals with high-quality medical supplies and equipment at competitive prices. We understand the critical role that reliable medical products play in patient care.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Since our founding, we've built strong relationships with healthcare providers across the nation, earning their trust through consistent quality, reliable delivery, and exceptional customer service.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-1">Quality Assured</h5>
                    <p className="text-gray-600">All products meet international medical standards</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-1">Fast Delivery</h5>
                    <p className="text-gray-600">Quick turnaround on orders with reliable logistics</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-1">Competitive Pricing</h5>
                    <p className="text-gray-600">Best prices in the industry without compromising quality</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-1">24/7 Support</h5>
                    <p className="text-gray-600">Dedicated customer service team always ready to help</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">Get In Touch</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-lg p-8 shadow-md text-center">
              <Mail className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Email</h4>
              <p className="text-gray-600">support@medisupplypro.com</p>
            </div>
            <div className="bg-white rounded-lg p-8 shadow-md text-center">
              <Phone className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Phone</h4>
              <p className="text-gray-600">1-800-MEDI-PRO</p>
            </div>
            <div className="bg-white rounded-lg p-8 shadow-md text-center">
              <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Address</h4>
              <p className="text-gray-600">123 Healthcare Blvd, Medical City, MC 12345</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
            <h4 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h4>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Clinic Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Your clinic name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Your message"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Package className="w-6 h-6" />
                <h5 className="font-bold text-lg">MediSupply Pro</h5>
              </div>
              <p className="text-gray-400 text-sm">Quality medical supplies for healthcare professionals</p>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Quick Links</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Browse Products</a></li>
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Support</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Legal</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8">
            <p className="text-center text-gray-400 text-sm">
              &copy; 2024 MediSupply Pro. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
