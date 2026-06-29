import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="text-center animate-slide-up">
        <h1 className="font-display text-8xl font-bold text-coral mb-4">404</h1>
        <h2 className="font-display text-2xl font-semibold text-ink dark:text-white mb-3">Page not found</h2>
        <p className="text-gray-400 mb-8 max-w-sm mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="btn-primary py-3 px-8">Back to home</Link>
      </div>
    </div>
  );
}
