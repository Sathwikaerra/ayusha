export default function CategoryTabs({ categories, active, setActive }) {
  return (
    <div className="flex gap-3 mb-6">
      {categories.map(cat => (
        <button key={cat} onClick={() => setActive(cat)}
          className={`px-4 py-2 rounded ${active === cat ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>
          {cat}
        </button>
      ))}
    </div>
  );
}
