import "./App.css";

function App() {
  return (
    <div className="app">

    <div className="particles">
  {Array.from({ length: 12 }).map((_, i) => (
    <span key={i}></span>
  ))}
</div>

      <nav className="navbar">
        <h2>🚀 MyPWA</h2>
        <button className="install-btn">Install App</button>
      </nav>

      <section className="hero">
        <h1>Progressive Web App</h1>

        <p>
          Aplikasi web modern yang cepat, dapat diinstal,
          responsif, dan tetap berjalan dengan dukungan
          Service Worker.
        </p>

        <div className="hero-buttons">
          <button className="primary">
            Mulai Sekarang
          </button>

          <button className="secondary">
            Pelajari Lebih Lanjut
          </button>
        </div>
      </section>

      <section className="features">
        <div className="card">
          <div className="icon">⚡</div>
          <h3>Fast Loading</h3>
          <p>Performa tinggi dengan caching otomatis.</p>
        </div>

        <div className="card">
          <div className="icon">📱</div>
          <h3>Installable</h3>
          <p>Dapat dipasang seperti aplikasi Android.</p>
        </div>

        <div className="card">
          <div className="icon">🌐</div>
          <h3>Offline Ready</h3>
          <p>Tetap dapat digunakan saat offline.</p>
        </div>
      </section>

      <footer>
        © 2026 My Progressive Web App
      </footer>
    </div>
  );
}

export default App;