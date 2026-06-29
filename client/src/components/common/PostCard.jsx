import { Link } from 'react-router-dom';

const CATEGORY_COLORS = {
  Technology: 'bg-blue-100 text-blue-700',
  Education: 'bg-green-100 text-green-700',
  Travel: 'bg-yellow-100 text-yellow-700',
  Lifestyle: 'bg-purple-100 text-purple-700',
  Sports: 'bg-orange-100 text-orange-700',
  Programming: 'bg-pink-100 text-pink-700',
};

const FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&q=80',
  'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&q=80',
  'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=600&q=80',
];

export default function PostCard({ post, index = 0 }) {
  const colorClass = CATEGORY_COLORS[post.category] || 'bg-gray-100 text-gray-700';
  const imgSrc = post.image || FALLBACK_IMAGES[index % FALLBACK_IMAGES.length];
  const excerpt = post.content.replace(/<[^>]*>/g, '').slice(0, 120) + '...';
  const date = new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <article className="card group flex flex-col overflow-hidden animate-fade-in">
      {/* Image */}
      <Link to={`/posts/${post._id}`} className="block overflow-hidden aspect-video bg-gray-100">
        <img
          src={imgSrc}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { e.target.src = FALLBACK_IMAGES[0]; }}
        />
      </Link>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-3">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${colorClass}`}>
            {post.category}
          </span>
          <span className="text-xs text-gray-400">{date}</span>
        </div>

        <Link to={`/posts/${post._id}`}>
          <h2 className="font-display font-bold text-lg text-ink dark:text-white leading-snug mb-2 group-hover:text-coral transition-colors line-clamp-2">
            {post.title}
          </h2>
        </Link>

        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4 flex-1 line-clamp-3">
          {excerpt}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-coral text-white flex items-center justify-center text-xs font-semibold">
              {post.author?.name?.charAt(0).toUpperCase()}
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400">{post.author?.name}</span>
          </div>
          <Link to={`/posts/${post._id}`} className="text-xs font-semibold text-coral hover:underline">
            Read more →
          </Link>
        </div>
      </div>
    </article>
  );
}
