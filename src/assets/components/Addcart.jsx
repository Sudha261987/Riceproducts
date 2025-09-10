 function AddToCart({ cart }) {
  return (
    <div className="p-4 bg-gray-50 rounded-lg shadow mt-4">
      <h2 className="text-lg font-bold mb-2">Your Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <ul>
          {cart.map((item) => (
            <li key={item.id} className="flex justify-between border-b py-2">
              <span>{item.name}</span>
              <span>₹{item.price}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
export default AddToCart;