import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider, useCart } from './contexts/CartContext';
import Home from './pages/Home';
import PublicCatalog from './pages/PublicCatalog';
import Login from './pages/Login';
import Register from './pages/Register';
import ProductCatalog from './pages/ProductCatalog';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderHistory from './pages/OrderHistory';
import AdminDashboard from './pages/AdminDashboard';
import ProductManagement from './pages/ProductManagement';
import { ShoppingCart, Package, History, LogOut, LayoutDashboard, Settings } from 'lucide-react';

type Page = 'home' | 'catalog' | 'public-catalog' | 'cart' | 'checkout' | 'orders' | 'admin-dashboard' | 'admin-products' | 'auth';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [showAuth, setShowAuth] = useState<'login' | 'register'>('login');
  const { user, profile, signOut } = useAuth();
  const { getItemCount } = useCart();

  if (!user) {
    if (currentPage === 'auth') {
      return showAuth === 'login' ? (
        <Login onSwitchToRegister={() => setShowAuth('register')} />
      ) : (
        <Register onSwitchToLogin={() => setShowAuth('login')} />
      );
    }

    if (currentPage === 'home') {
      return (
        <Home
          onViewCatalog={() => setCurrentPage('public-catalog')}
          onSignIn={() => setCurrentPage('auth')}
        />
      );
    }

    if (currentPage === 'public-catalog') {
      return (
        <PublicCatalog onSignIn={() => setCurrentPage('auth')} />
      );
    }

    return (
      <Home
        onViewCatalog={() => setCurrentPage('public-catalog')}
        onSignIn={() => setCurrentPage('auth')}
      />
    );
  }

  const isAdmin = profile?.is_admin || false;

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Package className="w-8 h-8 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">MediSupply Pro</h1>
            </div>

            <div className="flex items-center gap-6">
              {!isAdmin && (
                <>
                  <button
                    onClick={() => setCurrentPage('catalog')}
                    className={`font-medium transition-colors ${
                      currentPage === 'catalog'
                        ? 'text-blue-600'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Shop
                  </button>
                  <button
                    onClick={() => setCurrentPage('orders')}
                    className={`flex items-center gap-2 font-medium transition-colors ${
                      currentPage === 'orders'
                        ? 'text-blue-600'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <History className="w-5 h-5" />
                    Orders
                  </button>
                  <button
                    onClick={() => setCurrentPage('cart')}
                    className={`flex items-center gap-2 font-medium transition-colors relative ${
                      currentPage === 'cart'
                        ? 'text-blue-600'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Cart
                    {getItemCount() > 0 && (
                      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {getItemCount()}
                      </span>
                    )}
                  </button>
                </>
              )}

              {isAdmin && (
                <>
                  <button
                    onClick={() => setCurrentPage('admin-dashboard')}
                    className={`flex items-center gap-2 font-medium transition-colors ${
                      currentPage === 'admin-dashboard'
                        ? 'text-blue-600'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <LayoutDashboard className="w-5 h-5" />
                    Dashboard
                  </button>
                  <button
                    onClick={() => setCurrentPage('admin-products')}
                    className={`flex items-center gap-2 font-medium transition-colors ${
                      currentPage === 'admin-products'
                        ? 'text-blue-600'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Settings className="w-5 h-5" />
                    Products
                  </button>
                </>
              )}

              <div className="flex items-center gap-4 ml-4 pl-4 border-l">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{profile?.full_name}</p>
                  {profile?.clinic_name && (
                    <p className="text-xs text-gray-600">{profile.clinic_name}</p>
                  )}
                  {isAdmin && (
                    <p className="text-xs font-semibold text-blue-600">Admin</p>
                  )}
                </div>
                <button
                  onClick={signOut}
                  className="text-gray-600 hover:text-red-600 transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {!isAdmin && currentPage === 'catalog' && <ProductCatalog />}
        {!isAdmin && currentPage === 'cart' && (
          <Cart onCheckout={() => setCurrentPage('checkout')} />
        )}
        {!isAdmin && currentPage === 'checkout' && (
          <Checkout
            onSuccess={() => setCurrentPage('orders')}
            onCancel={() => setCurrentPage('cart')}
          />
        )}
        {!isAdmin && currentPage === 'orders' && <OrderHistory />}
        {isAdmin && currentPage === 'admin-dashboard' && <AdminDashboard />}
        {isAdmin && currentPage === 'admin-products' && <ProductManagement />}
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
