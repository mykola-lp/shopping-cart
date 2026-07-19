import { Outlet } from 'react-router';

import Navbar from './components/Navbar/Navbar';
import { CartProvider } from './context/CartContext';

function Layout() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-stone-100 text-stone-950">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </CartProvider>
  );
}

export default Layout;
