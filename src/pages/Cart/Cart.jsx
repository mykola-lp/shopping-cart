import { useCart } from '../../context/useCart';

function Cart() {
  const {
    cartItems,
    cartTotal,
    decreaseQuantity,
    increaseQuantity,
    removeFromCart,
    updateQuantity,
  } = useCart();

  if (cartItems.length === 0) {
    return <p>Your cart is empty.</p>;
  }

  return (
    <section>
      <h1>Your Cart</h1>
      {cartItems.map((item) => (
        <article key={item.id}>
          <img src={item.image} alt={item.title} width="96" height="96" />
          <h2>{item.title}</h2>
          <p>${item.price.toFixed(2)}</p>
          <button
            type="button"
            onClick={() => decreaseQuantity(item.id)}
            aria-label={`Decrease quantity for ${item.title}`}
          >
            -
          </button>
          <input
            type="number"
            min="1"
            value={item.quantity}
            onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
            aria-label={`Quantity for ${item.title}`}
          />
          <button
            type="button"
            onClick={() => increaseQuantity(item.id)}
            aria-label={`Increase quantity for ${item.title}`}
          >
            +
          </button>
          <p>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
          <button type="button" onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </article>
      ))}
      <p>Total: ${cartTotal.toFixed(2)}</p>
    </section>
  );
}

export default Cart;
