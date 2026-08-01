import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="glass-panel">
        <span>404</span>
        <h1>Page not found</h1>
        <p>The page you opened does not exist in Shivam Raj’s portfolio.</p>
        <Link to="/">
          <FiArrowLeft /> Back home
        </Link>
      </div>
    </main>
  );
}
