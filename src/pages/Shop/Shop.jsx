import { useLoaderData } from 'react-router';

import ProductCard from './ProductCard';

function Shop() {
  const products = useLoaderData();

  return (
    <section>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-950">Shop</h1>

        <p className="mt-2 text-stone-600">
          Pick a quantity before adding items to the cart.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default Shop;
