import { useLoaderData } from 'react-router';

import ProductCard from './ProductCard';

function Shop() {
  const products = useLoaderData();

  return (
    <section>
      <h1>Shop</h1>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  );
}

export default Shop;
