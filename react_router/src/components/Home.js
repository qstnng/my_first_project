import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <span className="eyebrow">Добро пожаловать</span>
      <h1>Покупки, которые радуют</h1>
      <p>Это главная страница нашего приложения. Перейдите в каталог, чтобы посмотреть товары.</p>
      <Link className="button-link" to="/products">Перейти к товарам</Link>
    </section>
  );
}

export default Home;
