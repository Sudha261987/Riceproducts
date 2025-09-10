 function Navbar({ cart }) {
  return (
    <nav className="bg-green-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Rice Store</h1>
      <div>
        🛒 Cart: <span className="font-bold">{cart.length}</span>
      </div>
    </nav>
  );
}
export default Navbar;