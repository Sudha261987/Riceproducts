 function Filter({ search, setSearch, filter, setFilter, sort, setSort }) {
  return (
    <div className="flex flex-wrap gap-4 p-4 bg-gray-100 rounded-lg shadow">
      {/* Search */}
      <input
        type="text"
        placeholder="Search rice..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 rounded w-1/3"
      />

      {/* Category filter */}
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="All">All Categories</option>
        <option value="Premium">Premium</option>
        <option value="Regular">Regular</option>
        <option value="Healthy">Healthy</option>
      </select>

      {/* Sort */}
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="none">Sort by</option>
        <option value="price-low">Price: Low to High</option>
        <option value="price-high">Price: High to Low</option>
        <option value="rating">Rating</option>
      </select>
    </div>
  );
}
export default Filter;