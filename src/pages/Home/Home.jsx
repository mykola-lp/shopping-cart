function Home() {
  return (
    <section className="grid gap-8 rounded-lg bg-white p-8 shadow-sm ring-1 ring-stone-200 md:grid-cols-[1.2fr_0.8fr] md:items-center">
      <div>
        <p className="mb-3 text-sm font-semibold uppercase text-emerald-700">
          Everyday essentials
        </p>

        <h1 className="mb-4 text-4xl font-bold text-stone-950">
          Welcome to the Shop
        </h1>

        <p className="max-w-xl text-lg leading-8 text-stone-600">
          Browse simple product picks, choose quantities, and keep your cart
          updated while you shop.
        </p>
      </div>

      <div className="rounded-lg bg-emerald-50 p-6 ring-1 ring-emerald-100">
        <p className="text-5xl font-bold text-emerald-800">20+</p>

        <p className="mt-2 text-stone-700">
          Products loaded from Fake Store API
        </p>
      </div>
    </section>
  );
}

export default Home;
