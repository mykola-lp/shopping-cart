import { useState } from 'react';

import { useCart } from '../../context/useCart';

function ProductCard({ product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  function updateQuantity(nextQuantity) {
    const parsedQuantity = Number(nextQuantity);

    if (!Number.isFinite(parsedQuantity)) {
      setQuantity(1);
      return;
    }

    setQuantity(Math.max(1, Math.floor(parsedQuantity)));
  }

  function handleSubmit(event) {
    event.preventDefault();
    addToCart(product, quantity);
  }

  return (
    <article>
      <img src={product.image} alt={product.title} width="160" height="160" />
      <h2>{product.title}</h2>
      <p>${product.price.toFixed(2)}</p>
      <form onSubmit={handleSubmit}>
        <button
          type="button"
          onClick={() => updateQuantity(quantity - 1)}
          aria-label={`Decrease quantity for ${product.title}`}
        >
          -
        </button>
        <input
          type="number"
          min="1"
          value={quantity}
          aria-label={`Quantity for ${product.title}`}
          onChange={(event) => updateQuantity(event.target.value)}
        />
        <button
          type="button"
          onClick={() => updateQuantity(quantity + 1)}
          aria-label={`Increase quantity for ${product.title}`}
        >
          +
        </button>
        <button type="submit">Add To Cart</button>
      </form>
    </article>
  );
}

export default ProductCard;
