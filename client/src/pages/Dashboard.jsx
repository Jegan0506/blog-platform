import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getMyPosts, deletePost } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { PageSpinner } from '../components/common/Spinner';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getMyPosts();
        setPosts(data.posts);
      } catch {
        toast.error('Failed to load posts');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post permanently?')) return;
    try {
      await deletePost(id);
      setPosts(prev => prev.filter(p => p._id !== id));
      toast.success('Post deleted');
    } catch {
      toast.error('Failed to delete post');
    }
  };

  if (loading) return <PageSpinner />;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-ink dark:text-white">Dashboard</h1>
          <p className="text-gray-500 mt-1">Manage your posts and profile</p>
        </div>
        <Link to="/create" className="btn-primary">+ New Post</Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Total Posts', value: posts.length, icon: '📝' },
          { label: 'Total Likes', value: posts.reduce((sum, p) => sum + (p.likes?.length || 0), 0), icon: '❤️' },
          { label: 'Categories', value: new Set(posts.map(p => p.category)).size, icon: '📂' },
          { label: 'Member Since', value: new Date(user.createdAt || Date.now()).getFullYear(), icon: '📅' },
        ].map(stat => (
          <div key={stat.label} className="card p-5 text-center">
            <div className="text-2xl mb-1">{stat.icon}</div>
            <div className="font-display text-2xl font-bold text-ink dark:text-white">{stat.value}</div>
            <div className="text-xs text-gray-400 mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Profile summary */}
      <div className="card p-6 mb-8 flex items-center gap-5">
        <div className="w-16 h-16 rounded-full bg-coral text-white flex items-center justify-center text-2xl font-bold shrink-0">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="font-semibold text-ink dark:text-white text-lg">{user.name}</h2>
          <p className="text-gray-400 text-sm">{user.email}</p>
          {user.bio && <p className="text-gray-500 text-sm mt-1">{user.bio}</p>}
        </div>
        <Link to="/profile" className="btn-secondary text-sm shrink-0">Edit Profile</Link>
      </div>

      {/* Posts table */}
      <div>
        <h2 className="font-display text-xl font-bold text-ink dark:text-white mb-4">My Posts</h2>

        {posts.length === 0 ? (
          <div className="card p-12 text-center">
            <p className="text-4xl mb-3">✍️</p>
            <h3 className="font-display text-lg font-semibold dark:text-white mb-2">No posts yet</h3>
            <p className="text-gray-400 text-sm mb-5">Share your first story with the world</p>
            <Link to="/create" className="btn-primary">Write your first post</Link>
          </div>
        ) : (
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-mist dark:bg-gray-800 text-left">
                    <th className="px-5 py-3 font-medium text-gray-500 dark:text-gray-400">Title</th>
                    <th className="px-5 py-3 font-medium text-gray-500 dark:text-gray-400 hidden sm:table-cell">Category</th>
                    <th className="px-5 py-3 font-medium text-gray-500 dark:text-gray-400 hidden md:table-cell">Date</th>
                    <th className="px-5 py-3 font-medium text-gray-500 dark:text-gray-400 hidden md:table-cell">Likes</th>
                    <th className="px-5 py-3 font-medium text-gray-500 dark:text-gray-400">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                  {posts.map(post => (
                    <tr key={post._id} className="hover:bg-mist/50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="px-5 py-4">
                        <Link to={`/posts/${post._id}`} className="font-medium text-ink dark:text-white hover:text-coral transition-colors line-clamp-1">
                          {post.title}
                        </Link>
                      </td>
                      <td className="px-5 py-4 hidden sm:table-cell">
                        <span className="tag-chip">{post.category}</span>
                      </td>
                      <td className="px-5 py-4 text-gray-400 hidden md:table-cell">
                        {new Date(post.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-5 py-4 text-gray-400 hidden md:table-cell">
                        ❤️ {post.likes?.length || 0}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <Link
                            to={`/posts/${post._id}/edit`}
                            className="text-xs px-3 py-1.5 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 dark:text-white transition-colors"
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => handleDelete(post._id)}
                            className="text-xs px-3 py-1.5 border border-red-200 text-coral rounded-lg hover:bg-red-50 transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
