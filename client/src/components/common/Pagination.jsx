export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium hover:bg-mist disabled:opacity-40 disabled:cursor-not-allowed transition-colors dark:border-gray-700 dark:text-white dark:hover:bg-gray-800"
      >
        ← Prev
      </button>
      {pages.map(p => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
            p === currentPage
              ? 'bg-coral text-white'
              : 'border border-gray-200 hover:bg-mist dark:border-gray-700 dark:text-white dark:hover:bg-gray-800'
          }`}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium hover:bg-mist disabled:opacity-40 disabled:cursor-not-allowed transition-colors dark:border-gray-700 dark:text-white dark:hover:bg-gray-800"
      >
        Next →
      </button>
    </div>
  );
}
