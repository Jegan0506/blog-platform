import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getPosts } from '../services/api';
import PostCard from '../components/common/PostCard';
import Pagination from '../components/common/Pagination';
import { PageSpinner } from '../components/common/Spinner';

const CATEGORIES = ['All', 'Technology', 'Education', 'Travel', 'Lifestyle', 'Sports', 'Programming'];

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');

  const category = searchParams.get('category') || 'All';
  const search = searchParams.get('search') || '';

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page: currentPage, limit: 9 };
      if (search) params.search = search;
      if (category !== 'All') params.category = category;
      const { data } = await getPosts(params);
      setPosts(data.posts);
      setTotalPages(data.pages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [currentPage, search, category]);

  useEffect(() => { fetchPosts(); }, [fetchPosts]);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    const next = new URLSearchParams(searchParams);
    if (searchInput) next.set('search', searchInput);
    else next.delete('search');
    setSearchParams(next);
  };

  const handleCategory = (cat) => {
    setCurrentPage(1);
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    next.delete('search');
    setSearchParams(next);
    setSearchInput('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      {/* Hero */}
      <div className="text-center mb-12 animate-slide-up">
        <h1 className="font-display text-4xl md:text-6xl font-bold text-ink dark:text-white mb-4 leading-tight">
          Stories worth <span className="text-coral">reading.</span>
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-lg max-w-xl mx-auto">
          Discover ideas, insights, and perspectives from writers around the world.
        </p>

        {/* Search */}
        <form onSubmit={handleSearch} className="mt-8 flex gap-2 max-w-md mx-auto">
          <input
            type="text"
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
            placeholder="Search posts..."
            className="input-field flex-1"
          />
          <button type="submit" className="btn-primary whitespace-nowrap">Search</button>
        </form>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => handleCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
              category === cat
                ? 'bg-coral text-white shadow-sm'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Active filters display */}
      {(search || category !== 'All') && (
        <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
          <span>Showing results for:</span>
          {search && <span className="tag-chip">"{search}"</span>}
          {category !== 'All' && <span className="tag-chip">{category}</span>}
          <button onClick={() => { setSearchParams({}); setSearchInput(''); }} className="text-coral underline ml-1">Clear</button>
        </div>
      )}

      {/* Posts Grid */}
      {loading ? (
        <PageSpinner />
      ) : posts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-4xl mb-4">📭</p>
          <h3 className="font-display text-xl font-semibold mb-2 dark:text-white">No posts found</h3>
          <p className="text-gray-400">Try a different search or category.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, i) => <PostCard key={post._id} post={post} index={i} />)}
          </div>
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
        </>
      )}
    </div>
  );
}
