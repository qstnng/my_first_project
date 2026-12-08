import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Products from "./components/Products";
import ProductDetail from "./components/ProductDetail";
import Contact from "./components/Contact";
import ContactSuccess from "./components/ContactSuccess";
import NotFound from "./components/NotFound";

// Маршруты приложения
function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container header-content">
          <NavLink className="brand" to="/">Мой магазин</NavLink>
          <nav className="navigation" aria-label="Основная навигация">
            <NavLink to="/" end>Главная</NavLink>
            <NavLink to="/about">О нас</NavLink>
            <NavLink to="/products">Товары</NavLink>
            <NavLink to="/contact">Контакты</NavLink>
          </nav>
        </div>
      </header>

      <main className="container page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/contact/success" element={<ContactSuccess />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="container">Практическая работа №18 · React Router</div>
      </footer>
    </div>
  );
}

export default App;