import { Link } from 'react-router';

function ErrorPage() {
  return (
    <div>
      <h1>Page not found</h1>

      <Link to="/">Go back home</Link>
    </div>
  );
}

export default ErrorPage;
