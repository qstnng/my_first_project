import { Link, useNavigate, useParams } from "react-router-dom";
import { products } from "./Products";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <section className="content-card">
        <h1>Товар не найден</h1>
        <p>Товара с таким ID не существует.</p>
        <button className="button-link" onClick={() => navigate("/products")}>Вернуться к товарам</button>
      </section>
    );
  }

  return (
    <section className="content-card product-detail">
      <button className="back-button" onClick={() => navigate(-1)}>← Назад</button>
      <span className="eyebrow">Карточка товара · ID {product.id}</span>
      <h1>{product.name}</h1>
      <p className="detail-price">{product.price.toLocaleString("ru-RU")} руб.</p>
      <p>{product.description}</p>
      <p><strong>Категория:</strong> {product.category}</p>
      <p><strong>ID товара:</strong> {product.id}</p>
      <Link className="button-link" to="/products">К списку товаров</Link>
    </section>
  );
}

export default ProductDetail;