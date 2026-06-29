import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getPost, updatePost } from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { PageSpinner } from '../components/common/Spinner';
import Spinner from '../components/common/Spinner';

const CATEGORIES = ['Technology', 'Education', 'Travel', 'Lifestyle', 'Sports', 'Programming'];

export default function EditPost() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', content: '', image: '', category: 'Technology', tags: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getPost(id);
        if (data.post.author._id !== user._id) {
          toast.error('Not authorized');
          return navigate('/');
        }
        setForm({
          title: data.post.title,
          content: data.post.content,
          image: data.post.image || '',
          category: data.post.category,
          tags: data.post.tags?.join(', ') || ''
        });
      } catch {
        toast.error('Post not found');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id, user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updatePost(id, form);
      toast.success('Post updated!');
      navigate(`/posts/${id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <PageSpinner />;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 animate-slide-up">
      <h1 className="font-display text-3xl font-bold text-ink dark:text-white mb-8">Edit post</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Title</label>
          <input type="text" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="input-field text-lg font-display" required />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Category</label>
            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="input-field">
              {CATEGORIES.map(cat => <option key={cat}>{cat}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Tags</label>
            <input type="text" value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} className="input-field" placeholder="react, webdev" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Featured image URL</label>
          <input type="url" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} className="input-field" />
          {form.image && (
            <img src={form.image} alt="preview" className="mt-2 rounded-lg h-32 object-cover w-full" onError={e => e.target.style.display='none'} />
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Content</label>
          <textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} rows={14} className="input-field resize-y" required />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2 py-3 px-8">
            {saving ? <Spinner size="sm" /> : null}
            {saving ? 'Saving...' : 'Save changes'}
          </button>
          <button type="button" onClick={() => navigate(-1)} className="btn-secondary py-3 px-6">Cancel</button>
        </div>
      </form>
    </div>
  );
}
