import { RouterProvider, createMemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import App from './App';

import Home from './pages/Home/Home';
import Shop from './pages/Shop/Shop';
import Cart from './pages/Cart/Cart';

const products = [
  {
    id: 1,
    title: 'Canvas Backpack',
    price: 45.5,
    image: 'https://example.com/backpack.jpg',
  },
  {
    id: 2,
    title: 'Ceramic Mug',
    price: 12.25,
    image: 'https://example.com/mug.jpg',
  },
];

function renderRoute(initialEntry = '/') {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        element: <App />,
        children: [
          { index: true, element: <Home /> },
          {
            path: 'shop',
            element: <Shop />,
            loader: () => products,
          },
          { path: 'cart', element: <Cart /> },
        ],
      },
    ],
    { initialEntries: [initialEntry] },
  );

  render(<RouterProvider router={router} />);

  return router;
}

async function addProductToCart(productTitle, quantity = 1) {
  const user = userEvent.setup();
  renderRoute('/shop');

  const quantityInput = await screen.findByRole('spinbutton', {
    name: `Quantity for ${productTitle}`,
  });

  if (quantity !== 1) {
    await user.clear(quantityInput);
    await user.type(quantityInput, String(quantity));
  }

  const productCard = screen
    .getByRole('heading', { name: productTitle })
    .closest('article');

  await user.click(
    within(productCard).getByRole('button', { name: /add to cart/i }),
  );

  await user.click(screen.getByRole('link', { name: /^cart \(/i }));

  return user;
}

describe('shopping cart app', () => {
  it('renders the home page by default', () => {
    renderRoute();

    expect(
      screen.getByRole('heading', { name: /welcome to the shop/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /shop/i })).toBeInTheDocument();
  });

  it('navigates to the shop page from the navbar', async () => {
    const user = userEvent.setup();
    renderRoute();

    await user.click(screen.getByRole('link', { name: /shop/i }));

    expect(
      await screen.findByRole('heading', { name: 'Shop' }),
    ).toBeInTheDocument();
  });

  it('renders products from the shop route loader', async () => {
    renderRoute('/shop');

    expect(
      await screen.findByRole('heading', { name: 'Canvas Backpack' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Ceramic Mug' }),
    ).toBeInTheDocument();
  });

  it('increases and decreases a product quantity before adding to cart', async () => {
    const user = userEvent.setup();
    renderRoute('/shop');

    const quantityInput = await screen.findByRole('spinbutton', {
      name: 'Quantity for Canvas Backpack',
    });

    await user.click(
      screen.getByRole('button', {
        name: 'Increase quantity for Canvas Backpack',
      }),
    );
    expect(quantityInput).toHaveValue(2);

    await user.click(
      screen.getByRole('button', {
        name: 'Decrease quantity for Canvas Backpack',
      }),
    );
    expect(quantityInput).toHaveValue(1);
  });

  it('does not let product quantity go below one', async () => {
    const user = userEvent.setup();
    renderRoute('/shop');

    const quantityInput = await screen.findByRole('spinbutton', {
      name: 'Quantity for Canvas Backpack',
    });

    await user.click(
      screen.getByRole('button', {
        name: 'Decrease quantity for Canvas Backpack',
      }),
    );

    expect(quantityInput).toHaveValue(1);
  });

  it('adds the selected product quantity to the navbar cart count', async () => {
    const user = userEvent.setup();
    renderRoute('/shop');

    const quantityInput = await screen.findByRole('spinbutton', {
      name: 'Quantity for Canvas Backpack',
    });

    await user.clear(quantityInput);
    await user.type(quantityInput, '3');
    await user.click(
      screen.getAllByRole('button', { name: /add to cart/i })[0],
    );

    expect(
      screen.getByRole('link', { name: /cart \(3\)/i }),
    ).toBeInTheDocument();
  });

  it('shows an empty cart message when no products have been added', () => {
    renderRoute('/cart');

    expect(
      screen.getByRole('heading', { name: /your cart/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
  });

  it('shows added cart items with subtotal and total', async () => {
    await addProductToCart('Canvas Backpack', 2);

    expect(
      screen.getByRole('heading', { name: 'Canvas Backpack' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('spinbutton', { name: 'Quantity for Canvas Backpack' }),
    ).toHaveValue(2);
    expect(screen.getAllByText('$91.00')).toHaveLength(2);
  });

  it('updates cart quantity controls and total', async () => {
    const user = await addProductToCart('Ceramic Mug');

    const quantityInput = screen.getByRole('spinbutton', {
      name: 'Quantity for Ceramic Mug',
    });

    await user.click(
      screen.getByRole('button', {
        name: 'Increase quantity for Ceramic Mug',
      }),
    );

    expect(quantityInput).toHaveValue(2);
    expect(screen.getAllByText('$24.50')).toHaveLength(2);
  });

  it('removes an item from the cart', async () => {
    const user = await addProductToCart('Canvas Backpack');

    await user.click(screen.getByRole('button', { name: /remove/i }));

    expect(screen.queryByText('Canvas Backpack')).not.toBeInTheDocument();
    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
  });
});
