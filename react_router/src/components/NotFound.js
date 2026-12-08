import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="content-card not-found">
      <span className="eyebrow">Ошибка 404</span>
      <h1>Страница не найдена</h1>
      <p>Запрашиваемая страница не существует или была перемещена.</p>
      <Link className="button-link" to="/">Вернуться на главную</Link>
    </section>
  );
}

export default NotFound;