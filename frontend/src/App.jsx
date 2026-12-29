import React from "react";
import { useEffect, useMemo, useState } from "react";
import { Search, ShoppingBag, Plus, Minus, X, Menu, UserRound, LogOut, ArrowRight, Check } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const categories = ["All", "Electronics", "Fashion", "Accessories", "Home"];

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("shopease-cart") || "[]"));
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("shopease-user") || "null"));
  const [notice, setNotice] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch(`${API_URL}/products`);
        if (!response.ok) throw new Error("The product server did not respond.");
        setProducts(await response.json());
      } catch (err) {
        setError(`${err.message} Start the backend and check your MongoDB connection.`);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  useEffect(() => {
    localStorage.setItem("shopease-cart", JSON.stringify(cart));
  }, [cart]);

  const visibleProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, category, search]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function addToCart(product) {
    setCart((current) => {
      const found = current.find((item) => item._id === product._id);
      if (found) return current.map((item) => item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...current, { ...product, quantity: 1 }];
    });
    setNotice(`${product.name} added to your bag`);
    window.setTimeout(() => setNotice(""), 2200);
  }

  function changeQuantity(id, amount) {
    setCart((current) => current
      .map((item) => item._id === id ? { ...item, quantity: item.quantity + amount } : item)
      .filter((item) => item.quantity > 0));
  }

  function handleAuthSuccess(data) {
    localStorage.setItem("shopease-token", data.token);
    localStorage.setItem("shopease-user", JSON.stringify(data.user));
    setUser(data.user);
    setAuthOpen(false);
    setNotice(`Welcome, ${data.user.name}!`);
    window.setTimeout(() => setNotice(""), 2200);
  }

  function logout() {
    localStorage.removeItem("shopease-token");
    localStorage.removeItem("shopease-user");
    setUser(null);
  }

  return (
    <div className="app-shell">
      <div className="announcement">A little something good for your everyday. <span>Explore the collection →</span></div>
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">s.</span> shopease</a>
        <nav className="desktop-nav">
          <a href="#shop">Shop all</a><a href="#shop" onClick={() => setCategory("Fashion")}>Fashion</a><a href="#shop" onClick={() => setCategory("Home")}>Home & living</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button account-button" onClick={() => user ? logout() : setAuthOpen(true)} title={user ? "Log out" : "Account"}>
            {user ? <LogOut size={19} /> : <UserRound size={19} />}
            <span>{user ? "Log out" : "Account"}</span>
          </button>
          <button className="bag-button" onClick={() => setCartOpen(true)}><ShoppingBag size={18} /> Bag <span className="bag-count">{cartCount}</span></button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">THE EVERYDAY EDIT · 2026</p>
            <h1>Good things.<br /><em>Everyday.</em></h1>
            <p className="hero-description">Thoughtful finds for the little moments that make your day. Discover pieces you'll reach for again and again.</p>
            <a className="primary-link" href="#shop">Explore the collection <ArrowRight size={17} /></a>
          </div>
          <div className="hero-image-wrap">
            <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400" alt="Warm, curated lifestyle shop interior" />
            <div className="image-note"><span>01 / 04</span><strong>Made for your everyday</strong></div>
          </div>
          <div className="hero-side-note">A GOOD DAY STARTS WITH GOOD FINDS — SHOP EASE</div>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading">
            <div><p className="eyebrow">A FEW FAVOURITES</p><h2>Find your <em>something.</em></h2></div>
            <p className="section-intro">Useful, lovely, and ready to become part of your routine.</p>
          </div>
          <div className="shop-tools">
            <div className="category-tabs">
              {categories.map((item) => <button key={item} className={category === item ? "category active" : "category"} onClick={() => setCategory(item)}>{item}</button>)}
            </div>
            <label className="search-box"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Find something..." /></label>
          </div>

          {loading && <div className="state-message">Getting the good stuff ready…</div>}
          {error && <div className="state-message error-message">{error}</div>}
          {!loading && !error && visibleProducts.length === 0 && <div className="state-message">No products found. Try another search.</div>}
          <div className="product-grid">
            {visibleProducts.map((product, index) => (
              <article className="product-card" key={product._id}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  {index === 0 && <span className="product-tag">EVERYDAY PICK</span>}
                  <button className="quick-add" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to bag`}><Plus size={19} /></button>
                </div>
                <div className="product-info"><div><p className="product-category">{product.category}</p><h3>{product.name}</h3></div><strong>₹{product.price.toLocaleString("en-IN")}</strong></div>
                <p className="product-description">{product.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="promise-strip"><div><span>01</span><strong>Picked with care</strong><p>Useful pieces, thoughtfully chosen.</p></div><div><span>02</span><strong>Easy everyday style</strong><p>Simple finds that fit your routine.</p></div><div><span>03</span><strong>A smoother experience</strong><p>Browse, add to bag, and keep shopping.</p></div></section>
      </main>

      <footer><a className="brand footer-brand" href="#"><span className="brand-mark">s.</span> shopease</a><p>Good things for everyday living.</p><span>© 2026 ShopEase · Practice project</span></footer>

      {notice && <div className="toast"><Check size={17} /> {notice}</div>}

      {cartOpen && <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && setCartOpen(false)}>
        <aside className="cart-drawer">
          <div className="drawer-heading"><div><p className="eyebrow">YOUR PICKS</p><h2>Your bag <span>({cartCount})</span></h2></div><button className="close-button" onClick={() => setCartOpen(false)}><X /></button></div>
          {cart.length === 0 ? <div className="empty-cart"><ShoppingBag size={35} /><h3>Your bag is waiting.</h3><p>Find something you'll love and add it here.</p><button className="dark-button" onClick={() => setCartOpen(false)}>Continue shopping</button></div> :
            <><div className="cart-items">{cart.map((item) => <div className="cart-item" key={item._id}><img src={item.image} alt={item.name} /><div className="cart-item-details"><h3>{item.name}</h3><strong>₹{item.price.toLocaleString("en-IN")}</strong><div className="quantity"><button onClick={() => changeQuantity(item._id, -1)}><Minus size={13} /></button><span>{item.quantity}</span><button onClick={() => changeQuantity(item._id, 1)}><Plus size={13} /></button></div></div><button className="remove-button" onClick={() => setCart((current) => current.filter((p) => p._id !== item._id))}>Remove</button></div>)}</div>
            <div className="cart-bottom"><div className="subtotal"><span>Subtotal</span><strong>₹{total.toLocaleString("en-IN")}</strong></div><p>Shipping and taxes are not included.</p><button className="dark-button" onClick={() => { setCartOpen(false); setNotice("Checkout is a demo feature and payments are not enabled."); window.setTimeout(() => setNotice(""), 2800); }}>Continue to checkout <ArrowRight size={17} /></button></div></>}
        </aside>
      </div>}

      {authOpen && <AuthModal mode={authMode} setMode={setAuthMode} onClose={() => setAuthOpen(false)} onSuccess={handleAuthSuccess} />}
    </div>
  );
}

function AuthModal({ mode, setMode, onClose, onSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setMessage("");
    setBusy(true);
    try {
      const response = await fetch(`${API_URL}/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mode === "register" ? { name, email, password } : { email, password })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Something went wrong.");
      onSuccess(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  return <div className="overlay modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <div className="auth-modal"><button className="close-button modal-close" onClick={onClose}><X /></button><p className="eyebrow">WELCOME TO SHOPEASE</p><h2>{mode === "login" ? "Good to see you." : "Make yourself at home."}</h2><p className="auth-subtitle">{mode === "login" ? "Log in to your account to continue." : "Create an account to get started."}</p>
      <form onSubmit={submit}>
        {mode === "register" && <label>Your name<input value={name} onChange={(e) => setName(e.target.value)} required minLength="2" placeholder="Enter your name" /></label>}
        <label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" /></label>
        <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength="6" placeholder="At least 6 characters" /></label>
        {message && <p className="form-error">{message}</p>}
        <button className="dark-button" disabled={busy}>{busy ? "Please wait…" : mode === "login" ? "Log in" : "Create account"} <ArrowRight size={17} /></button>
      </form>
      <p className="switch-auth">{mode === "login" ? "New around here?" : "Already have an account?"} <button onClick={() => { setMessage(""); setMode(mode === "login" ? "register" : "login"); }}>{mode === "login" ? "Create an account" : "Log in"}</button></p>
    </div>
  </div>;
}

export default App;
