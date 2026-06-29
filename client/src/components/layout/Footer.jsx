import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-ink text-white mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-1 mb-3">
              <span className="text-coral text-xl font-display font-bold">Blog</span>
              <span className="text-white text-xl font-display font-bold">Sphere</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              A place for thinkers, creators, and curious minds. Share your story with the world.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-gray-400">Navigate</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/" className="hover:text-coral transition-colors">Home</Link></li>
              <li><Link to="/create" className="hover:text-coral transition-colors">Write a Post</Link></li>
              <li><Link to="/dashboard" className="hover:text-coral transition-colors">Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-gray-400">Categories</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              {['Technology', 'Programming', 'Travel', 'Lifestyle'].map(cat => (
                <li key={cat}>
                  <Link to={`/?category=${cat}`} className="hover:text-coral transition-colors">{cat}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-10 pt-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} BlogSphere. Built with MERN Stack.
        </div>
      </div>
    </footer>
  );
}
