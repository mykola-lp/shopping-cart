import { Link } from 'react-router';

import { useCart } from '../../context/useCart';

function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/shop">Shop</Link>
        </li>
        <li>
          <Link to="/cart">Cart ({cartCount})</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
