import { useEffect, useState } from "react";

const API = "http://localhost:3000/termekek";

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  color: string;
  rating: number;
  releaseYear: number;
  published: boolean;
}

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    price: 0,
    stock: 0,
    color: "",
    rating: 0,
    releaseYear: 2023,
    published: false,
  });

  async function fetchProducts() {
    try {
      const response = await fetch(API);
      if (!response.ok) throw new Error();
      const result = await response.json();
      setProducts(result);
    } catch {
      setError("Nem sikerült betölteni a termékeket.");
    }
  }

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setFormData({ name: "", price: 0, stock: 0, color: "", rating: 0, releaseYear: 2023, published: false });
        setError("Sikeres felvétel!");
        fetchProducts();
      } else {
        setError("Sikertelen felvétel!");
      }
    } catch {
      setError("Hálózati hiba a mentéskor!");
    }
  };

  const handleDeleteProduct = async (id: number) => {
    try {
      const res = await fetch(`${API}/${id}`, { method: "DELETE" });
      if (res.ok) {
        setError(`Sikeres törlés! (ID: ${id})`);
        fetchProducts();
      } else {
        setError("Sikertelen törlés!");
      }
    } catch {
      setError("Hálózati hiba a törléskor!");
    }
  };

  const handleUpdateStock = async (id: number, change: number) => {
    const product = products.find(p => p.id === id);
    if (!product) return;
    const newStock = Math.max(0, product.stock + change);
    try {
      const res = await fetch(`${API}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stock: newStock }),
      });
      if (res.ok) {
        fetchProducts();
      } else {
        setError("Sikertelen készlet módosítás!");
      }
    } catch {
      setError("Hálózati hiba a készlet módosításakor!");
    }
  };

  const handleTogglePublished = async (id: number, published: boolean) => {
    try {
      const res = await fetch(`${API}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: !published }),
      });
      if (res.ok) {
        fetchProducts();
      } else {
        setError("Sikertelen publikálás módosítás!");
      }
    } catch {
      setError("Hálózati hiba a publikálás módosításakor!");
    }
  };

  const handleUpdateColor = async (id: number, color: string) => {
    try {
      const res = await fetch(`${API}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ color }),
      });
      if (res.ok) {
        fetchProducts();
      } else {
        setError("Sikertelen szín módosítás!");
      }
    } catch {
      setError("Hálózati hiba a szín módosításakor!");
    }
  };

  const handleUpdateRating = async (id: number, rating: number) => {
    try {
      const res = await fetch(`${API}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating }),
      });
      if (res.ok) {
        fetchProducts();
      } else {
        setError("Sikertelen értékelés módosítás!");
      }
    } catch {
      setError("Hálózati hiba az értékelés módosításakor!");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const colors = ['Piros', 'Kék', 'Zöld', 'Sárga', 'Fekete'];

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px' }}>
      <h1>Termék Kezelő</h1>
      <p><a href="http://localhost:3000/api#/" target="_blank">http://localhost:3000/api#/</a></p>

      {error && (
        <div style={{ color: error.includes("Sikeres") ? 'green' : 'red', marginBottom: '20px' }}>
          {error}
          <button onClick={() => setError("")} style={{ marginLeft: '10px' }}>X</button>
        </div>
      )}

      <section style={{ marginBottom: '40px' }}>
        <h2>Új termék felvétele</h2>
        <form onSubmit={handleCreateProduct} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <label>Név: </label>
            <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
          </div>
          <div>
            <label>Ár: </label>
            <input type="number" min="0" value={formData.price || ""} onChange={e => setFormData({ ...formData, price: +e.target.value })} required />
          </div>
          <div>
            <label>Készlet: </label>
            <input type="number" min="0" value={formData.stock || ""} onChange={e => setFormData({ ...formData, stock: +e.target.value })} required />
          </div>
          <div>
            <label>Szín: </label>
            <input type="text" value={formData.color} onChange={e => setFormData({ ...formData, color: e.target.value })} required />
          </div>
          <div>
            <label>Értékelés: </label>
            <input type="number" min="0" max="10" value={formData.rating || ""} onChange={e => setFormData({ ...formData, rating: +e.target.value })} required />
          </div>
          <button type="submit">Mentés</button>
        </form>
      </section>

      <section>
        <h2>Termékek listája</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {products.map((product) => (
            <div key={product.id} style={{ border: '1px solid #ccc', padding: '10px' }}>
              <h3>{product.name}</h3>
              <p>Ár: {product.price} Ft</p>
              <p>Készlet: {product.stock}</p>
              <p>Szín: {product.color}</p>
              <p>Értékelés: {product.rating}/10</p>
              <p>Kiadás éve: {product.releaseYear}</p>
              <p>Publikált: {product.published ? 'Igen' : 'Nem'}</p>

              <div style={{ marginTop: '10px' }}>
                <button onClick={() => handleUpdateStock(product.id, 1)}>+</button>
                <button onClick={() => handleUpdateStock(product.id, -1)}>-</button>
                <button onClick={() => handleTogglePublished(product.id, product.published)}>
                  {product.published ? '❌' : '✅'}
                </button>
                <button onClick={() => handleDeleteProduct(product.id)}>🗑️</button>
              </div>

              <div style={{ marginTop: '10px' }}>
                <label>Szín: </label>
                <select value={product.color} onChange={(e) => handleUpdateColor(product.id, e.target.value)}>
                  {colors.map(color => (
                    <option key={color} value={color}>{color}</option>
                  ))}
                </select>
              </div>

              <div style={{ marginTop: '10px' }}>
                <label>Értékelés: </label>
                <select value={product.rating} onChange={(e) => handleUpdateRating(product.id, Number(e.target.value))}>
                  {[...Array(11).keys()].map(i => (
                    <option key={i} value={i}>{i}</option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
