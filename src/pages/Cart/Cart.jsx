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
    return (
      <section className="rounded-lg bg-white p-8 text-center shadow-sm ring-1 ring-stone-200">
        <h1 className="text-3xl font-bold text-stone-950">Your Cart</h1>
        <p className="mt-3 text-stone-600">Your cart is empty.</p>
      </section>
    );
  }

  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold text-stone-950">Your Cart</h1>

      <div className="grid gap-4">
        {cartItems.map((item) => (
          <article
            className="grid gap-4 rounded-lg bg-white p-4 shadow-sm ring-1 ring-stone-200 sm:grid-cols-[96px_1fr_auto] sm:items-center"
            key={item.id}
          >
            <div className="flex h-24 w-24 items-center justify-center rounded-md bg-stone-50 p-3">
              <img
                className="max-h-full max-w-full object-contain"
                src={item.image}
                alt={item.title}
                width="96"
                height="96"
              />
            </div>

            <div>
              <h2 className="font-semibold text-stone-950">{item.title}</h2>
              <p className="mt-1 text-sm text-stone-600">
                ${item.price.toFixed(2)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:justify-end">
              <div className="flex items-center rounded-md border border-stone-300 bg-white">
                <button
                  className="h-10 w-10 rounded-l-md text-lg font-semibold text-stone-700 transition hover:bg-stone-100"
                  type="button"
                  onClick={() => decreaseQuantity(item.id)}
                  aria-label={`Decrease quantity for ${item.title}`}
                >
                  -
                </button>

                <input
                  className="h-10 w-16 border-x border-stone-300 text-center text-stone-900 outline-none"
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) =>
                    updateQuantity(item.id, Number(e.target.value))
                  }
                  aria-label={`Quantity for ${item.title}`}
                />

                <button
                  className="h-10 w-10 rounded-r-md text-lg font-semibold text-stone-700 transition hover:bg-stone-100"
                  type="button"
                  onClick={() => increaseQuantity(item.id)}
                  aria-label={`Increase quantity for ${item.title}`}
                >
                  +
                </button>
              </div>

              <p className="min-w-28 font-semibold text-stone-900">
                ${(item.price * item.quantity).toFixed(2)}
              </p>

              <button
                className="rounded-md border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50"
                type="button"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-6 rounded-lg bg-emerald-900 p-5 text-right text-white">
        <p className="text-sm text-emerald-100">Total</p>
        <p className="text-3xl font-bold">${cartTotal.toFixed(2)}</p>
      </div>
    </section>
  );
}

export default Cart;
