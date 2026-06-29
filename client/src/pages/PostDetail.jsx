import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPost, getComments, addComment, deleteComment, toggleLike, toggleBookmark, deletePost } from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { PageSpinner } from '../components/common/Spinner';
import Spinner from '../components/common/Spinner';

export default function PostDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postRes, commentsRes] = await Promise.all([getPost(id), getComments(id)]);
        setPost(postRes.data.post);
        setComments(commentsRes.data.comments);
        if (user) {
          setLiked(postRes.data.post.likes?.includes(user._id));
          setBookmarked(postRes.data.post.bookmarks?.includes(user._id));
        }
        setLikeCount(postRes.data.post.likes?.length || 0);
      } catch {
        toast.error('Post not found');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, user, navigate]);

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setSubmitting(true);
    try {
      const { data } = await addComment(id, { text: commentText });
      setComments(prev => [data.comment, ...prev]);
      setCommentText('');
      toast.success('Comment added');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add comment');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await deleteComment(commentId);
      setComments(prev => prev.filter(c => c._id !== commentId));
      toast.success('Comment deleted');
    } catch {
      toast.error('Failed to delete comment');
    }
  };

  const handleLike = async () => {
    if (!user) return toast.error('Sign in to like posts');
    try {
      const { data } = await toggleLike(id);
      setLiked(data.liked);
      setLikeCount(data.likes);
    } catch { toast.error('Failed to update like'); }
  };

  const handleBookmark = async () => {
    if (!user) return toast.error('Sign in to bookmark posts');
    try {
      const { data } = await toggleBookmark(id);
      setBookmarked(data.bookmarked);
      toast.success(data.bookmarked ? 'Post bookmarked' : 'Bookmark removed');
    } catch { toast.error('Failed to update bookmark'); }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this post permanently?')) return;
    try {
      await deletePost(id);
      toast.success('Post deleted');
      navigate('/dashboard');
    } catch { toast.error('Failed to delete post'); }
  };

  if (loading) return <PageSpinner />;
  if (!post) return null;

  const isAuthor = user && post.author?._id === user._id;
  const date = new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 animate-fade-in">
      {/* Category & date */}
      <div className="flex items-center gap-3 mb-4">
        <span className="tag-chip">{post.category}</span>
        <span className="text-sm text-gray-400">{date}</span>
      </div>

      {/* Title */}
      <h1 className="font-display text-3xl md:text-4xl font-bold text-ink dark:text-white leading-tight mb-6">
        {post.title}
      </h1>

      {/* Author row */}
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-coral text-white flex items-center justify-center font-semibold">
            {post.author?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-medium text-ink dark:text-white text-sm">{post.author?.name}</p>
            {post.author?.bio && <p className="text-xs text-gray-400">{post.author.bio}</p>}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button onClick={handleLike} className={`flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${liked ? 'bg-red-50 text-coral' : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`}>
            {liked ? '❤️' : '🤍'} {likeCount}
          </button>
          <button onClick={handleBookmark} className={`text-sm px-3 py-1.5 rounded-lg transition-colors ${bookmarked ? 'bg-yellow-50 text-yellow-600' : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`}>
            {bookmarked ? '🔖' : '📄'}
          </button>
          {isAuthor && (
            <>
              <Link to={`/posts/${id}/edit`} className="text-sm px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 dark:text-white transition-colors">Edit</Link>
              <button onClick={handleDelete} className="text-sm px-3 py-1.5 rounded-lg border border-red-200 text-coral hover:bg-red-50 transition-colors">Delete</button>
            </>
          )}
        </div>
      </div>

      {/* Featured Image */}
      {post.image && (
        <div className="mb-8 rounded-2xl overflow-hidden">
          <img src={post.image} alt={post.title} className="w-full max-h-96 object-cover" />
        </div>
      )}

      {/* Content */}
      <div className="prose prose-lg max-w-none dark:text-gray-200 mb-8 leading-relaxed whitespace-pre-wrap text-gray-700">
        {post.content}
      </div>

      {/* Tags */}
      {post.tags?.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-10 pt-6 border-t border-gray-100 dark:border-gray-700">
          {post.tags.map(tag => (
            <span key={tag} className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs px-3 py-1 rounded-full">#{tag}</span>
          ))}
        </div>
      )}

      {/* Comments */}
      <div className="border-t border-gray-100 dark:border-gray-700 pt-8">
        <h2 className="font-display text-xl font-bold text-ink dark:text-white mb-6">
          Comments ({comments.length})
        </h2>

        {user ? (
          <form onSubmit={handleComment} className="mb-8">
            <textarea
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
              rows={3}
              placeholder="Share your thoughts..."
              className="input-field resize-none mb-3"
            />
            <button type="submit" disabled={submitting || !commentText.trim()} className="btn-primary flex items-center gap-2">
              {submitting ? <Spinner size="sm" /> : null}
              {submitting ? 'Posting...' : 'Post comment'}
            </button>
          </form>
        ) : (
          <div className="bg-mist dark:bg-gray-800 rounded-xl p-4 mb-8 text-sm text-gray-500 dark:text-gray-400">
            <Link to="/login" className="text-coral font-medium">Sign in</Link> to leave a comment.
          </div>
        )}

        <div className="space-y-4">
          {comments.length === 0 ? (
            <p className="text-gray-400 text-sm">No comments yet. Be the first!</p>
          ) : comments.map(comment => (
            <div key={comment._id} className="flex gap-3 p-4 bg-mist dark:bg-gray-800 rounded-xl">
              <div className="w-8 h-8 rounded-full bg-slate text-white flex items-center justify-center text-xs font-semibold shrink-0">
                {comment.user?.name?.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-medium text-sm text-ink dark:text-white">{comment.user?.name}</span>
                  <span className="text-xs text-gray-400">{new Date(comment.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">{comment.text}</p>
                {user && comment.user?._id === user._id && (
                  <button onClick={() => handleDeleteComment(comment._id)} className="text-xs text-coral mt-2 hover:underline">Delete</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
