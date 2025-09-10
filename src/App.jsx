import { useState } from "react";
import Navbar from "./assets/components/Navbar";
import Filter from "./assets/components/Filter";
import ProductCard from "./assets/components/Productcard";
import AddToCart from "./assets/components/Addcart";
import productsData from "./assets/data/productsData";

function App() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("none");
  const [cart, setCart] = useState([]);

  // Add to cart
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // Filter & sort products
  const filteredProducts = productsData
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((p) => (filter === "All" ? true : p.category === filter))
    .sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <div>
      <Navbar cart={cart} />
      <div className="container mx-auto p-4">
        <Filter
          search={search}
          setSearch={setSearch}
          filter={filter}
          setFilter={setFilter}
          sort={sort}
          setSort={setSort}
        />

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} />
          ))}
        </div>

        {/* Cart */}
        <AddToCart cart={cart} />
      </div>
    </div>
  );
}

export default App;