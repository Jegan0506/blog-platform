import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPost } from '../services/api';
import toast from 'react-hot-toast';
import Spinner from '../components/common/Spinner';

const CATEGORIES = ['Technology', 'Education', 'Travel', 'Lifestyle', 'Sports', 'Programming'];

export default function CreatePost() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', content: '', image: '', category: 'Technology', tags: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) return toast.error('Title and content are required');
    setLoading(true);
    try {
      const { data } = await createPost(form);
      toast.success('Post published!');
      navigate(`/posts/${data.post._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 animate-slide-up">
      <h1 className="font-display text-3xl font-bold text-ink dark:text-white mb-8">Write a new post</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Title *</label>
          <input
            type="text"
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            className="input-field text-lg font-display"
            placeholder="Your post title..."
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Category *</label>
            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="input-field">
              {CATEGORIES.map(cat => <option key={cat}>{cat}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Tags</label>
            <input
              type="text"
              value={form.tags}
              onChange={e => setForm({ ...form, tags: e.target.value })}
              className="input-field"
              placeholder="react, webdev, tips"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Featured image URL</label>
          <input
            type="url"
            value={form.image}
            onChange={e => setForm({ ...form, image: e.target.value })}
            className="input-field"
            placeholder="https://images.unsplash.com/..."
          />
          {form.image && (
            <img src={form.image} alt="preview" className="mt-2 rounded-lg h-32 object-cover w-full" onError={e => e.target.style.display='none'} />
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Content *</label>
          <textarea
            value={form.content}
            onChange={e => setForm({ ...form, content: e.target.value })}
            rows={14}
            className="input-field resize-y"
            placeholder="Write your post content here..."
            required
          />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 py-3 px-8">
            {loading ? <Spinner size="sm" /> : null}
            {loading ? 'Publishing...' : 'Publish post'}
          </button>
          <button type="button" onClick={() => navigate(-1)} className="btn-secondary py-3 px-6">Cancel</button>
        </div>
      </form>
    </div>
  );
}
