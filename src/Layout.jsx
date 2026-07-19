import { Outlet } from 'react-router';

import Navbar from './components/Navbar/Navbar';
import { CartProvider } from './context/CartContext';

function Layout() {
  return (
    <CartProvider>
      <Navbar />
      <Outlet />
    </CartProvider>
  );
}

export default Layout;