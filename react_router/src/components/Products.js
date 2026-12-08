import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

const products = [
  { id: 1, name: "Ноутбук", price: 50000, category: "electronics", description: "Мощный ноутбук для работы и учебы." },
  { id: 2, name: "Смартфон", price: 30000, category: "electronics", description: "Современный смартфон с отличной камерой." },
  { id: 3, name: "Книга", price: 500, category: "books", description: "Интересная книга для чтения и саморазвития." },
  { id: 4, name: "Наушники", price: 4000, category: "electronics", description: "Беспроводные наушники с чистым звучанием." },
  { id: 5, name: "Футболка", price: 1500, category: "clothing", description: "Удобная хлопковая футболка на каждый день." }
];

const categoryNames = {
  electronics: "Электроника",
  books: "Книги",
  clothing: "Одежда"
};

function Products() {
  const [filter, setFilter] = useState("all");
  const filteredProducts = useMemo(
    () => filter === "all" ? products : products.filter((product) => product.category === filter),
    [filter]
  );

  return (
    <section>
      <div className="section-heading">
        <div>
          <span className="eyebrow">Каталог</span>
          <h1>Наши товары</h1>
        </div>
        <label className="filter-control">
          Фильтр по категории
          <select value={filter} onChange={(event) => setFilter(event.target.value)}>
            <option value="all">Все категории</option>
            <option value="electronics">Электроника</option>
            <option value="books">Книги</option>
            <option value="clothing">Одежда</option>
          </select>
        </label>
      </div>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <article className="product-card" key={product.id}>
            <div className="product-visual">{product.category === "books" ? "📚" : product.category === "clothing" ? "👕" : "💻"}</div>
            <div className="product-info">
              <span className="category-label">{categoryNames[product.category]}</span>
              <h2>{product.name}</h2>
              <p className="price">{product.price.toLocaleString("ru-RU")} руб.</p>
              <Link className="text-link" to={`/products/${product.id}`}>Подробнее</Link>
            </div>
          </article>
        ))}
      </div>
      {filteredProducts.length === 0 && <p>В этой категории пока нет товаров.</p>}
    </section>
  );
}

export { products };
export default Products;