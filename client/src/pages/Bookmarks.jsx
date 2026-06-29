import { useState, useEffect } from 'react';
import { getBookmarks } from '../services/api';
import PostCard from '../components/common/PostCard';
import { PageSpinner } from '../components/common/Spinner';
import toast from 'react-hot-toast';

export default function Bookmarks() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getBookmarks();
        setPosts(data.posts);
      } catch {
        toast.error('Failed to load bookmarks');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  if (loading) return <PageSpinner />;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 animate-slide-up">
      <h1 className="font-display text-3xl font-bold text-ink dark:text-white mb-2">Bookmarks</h1>
      <p className="text-gray-400 mb-8">Posts you've saved for later</p>

      {posts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">🔖</p>
          <h3 className="font-display text-xl font-semibold dark:text-white mb-2">No bookmarks yet</h3>
          <p className="text-gray-400 text-sm">Save posts you want to read later by clicking the bookmark icon.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, i) => <PostCard key={post._id} post={post} index={i} />)}
        </div>
      )}
    </div>
  );
}
