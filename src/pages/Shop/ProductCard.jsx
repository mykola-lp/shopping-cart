import { useState } from 'react';

import { useCart } from '../../context/useCart';

function ProductCard({ product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  function updateQuantity(nextQuantity) {
    if (nextQuantity === '') {
      setQuantity('');
      return;
    }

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
    setQuantity(1);
  }

  return (
    <article className="flex h-full flex-col rounded-lg bg-white p-5 shadow-sm ring-1 ring-stone-200">
      <div className="mb-5 flex h-44 items-center justify-center rounded-md bg-stone-50 p-4">
        <img
          className="max-h-full max-w-full object-contain"
          src={product.image}
          alt={product.title}
          width="160"
          height="160"
        />
      </div>

      <h2 className="line-clamp-2 min-h-12 text-base font-semibold text-stone-950">
        {product.title}
      </h2>

      <p className="mt-3 text-lg font-bold text-emerald-800">
        ${product.price.toFixed(2)}
      </p>

      <form className="mt-auto pt-5" onSubmit={handleSubmit}>
        <div className="mb-3 flex items-center rounded-md border border-stone-300 bg-white">
          <button
            className="h-10 w-10 rounded-l-md text-lg font-semibold text-stone-700 transition hover:bg-stone-100"
            type="button"
            onClick={() => updateQuantity(Number(quantity || 1) - 1)}
            aria-label={`Decrease quantity for ${product.title}`}
          >
            -
          </button>

          <input
            className="h-10 w-full border-x border-stone-300 text-center text-stone-900 outline-none"
            type="number"
            min="1"
            value={quantity}
            aria-label={`Quantity for ${product.title}`}
            onChange={(event) => updateQuantity(event.target.value)}
          />

          <button
            className="h-10 w-10 rounded-r-md text-lg font-semibold text-stone-700 transition hover:bg-stone-100"
            type="button"
            onClick={() => updateQuantity(Number(quantity || 1) + 1)}
            aria-label={`Increase quantity for ${product.title}`}
          >
            +
          </button>
        </div>

        <button
          className="w-full rounded-md bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
          type="submit"
        >
          Add To Cart
        </button>
      </form>
    </article>
  );
}

export default ProductCard;
