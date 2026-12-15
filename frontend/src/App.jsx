import { useEffect, useState } from "react";
import { createProduct, getProducts } from "./services/api";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function loadProducts() {
    try {
      setError("");
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const newProduct = await createProduct({
        name,
        description: description || null,
        price: Number(price),
      });

      setProducts((current) => [...current, newProduct]);
      setName("");
      setDescription("");
      setPrice("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-8 text-3xl font-bold">
          Cloud Native Delivery Platform
        </h1>

        <section className="mb-10 rounded-lg border border-slate-700 bg-slate-900 p-6">
          <h2 className="mb-5 text-xl font-semibold">Add Product</h2>

          <form onSubmit={handleSubmit} className="grid gap-4">
            <input
              className="rounded border border-slate-700 bg-slate-800 p-3"
              placeholder="Product name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              maxLength={100}
            />

            <textarea
              className="rounded border border-slate-700 bg-slate-800 p-3"
              placeholder="Product description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />

            <input
              className="rounded border border-slate-700 bg-slate-800 p-3"
              type="number"
              placeholder="Price"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              min="0.01"
              step="0.01"
              required
            />

            <button
              className="rounded bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500 disabled:opacity-50"
              type="submit"
              disabled={submitting}
            >
              {submitting ? "Adding..." : "Add Product"}
            </button>
          </form>
        </section>

        <h2 className="mb-4 text-xl font-semibold">Products</h2>

        {loading && <p>Loading products...</p>}

        {error && <p className="mb-4 text-red-400">{error}</p>}

        {!loading && products.length === 0 && (
          <p className="text-slate-400">No products available.</p>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.id}
              className="rounded-lg border border-slate-700 bg-slate-900 p-5"
            >
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="mt-2 text-slate-400">{product.description}</p>
              <p className="mt-4 font-bold text-emerald-400">
                ₹{product.price}
              </p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

export default App;
