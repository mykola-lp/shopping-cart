import Layout from './Layout';
import ErrorPage from './ErrorPage';

import Home from './pages/Home/Home';
import Shop from './pages/Shop/Shop';
import Cart from './pages/Cart/Cart';

import { getProducts } from './services/fakeStoreApi';

const routes = [
  {
    path: '/',
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      {
        path: 'shop',
        element: <Shop />,
        loader: getProducts,
      },
      { path: 'cart', element: <Cart /> },
    ],
  },
];

export default routes;
