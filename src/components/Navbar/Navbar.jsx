import { Link } from 'react-router';

import { useCart } from '../../context/useCart';

function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="border-b border-stone-200 bg-white/90">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link className="text-xl font-bold text-emerald-900" to="/">
          Cart & Carry
        </Link>

        <ul className="flex items-center gap-2 text-sm font-medium text-stone-700">
          <li>
            <Link
              className="rounded-md px-3 py-2 transition hover:bg-stone-100 hover:text-emerald-800"
              to="/"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              className="rounded-md px-3 py-2 transition hover:bg-stone-100 hover:text-emerald-800"
              to="/shop"
            >
              Shop
            </Link>
          </li>
          <li>
            <Link
              className="rounded-md bg-emerald-700 px-3 py-2 text-white transition hover:bg-emerald-800"
              to="/cart"
            >
              Cart ({cartCount})
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
