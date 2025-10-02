import { Link, useLocation, useNavigate } from "react-router-dom";
import { routes } from "shared/config/routes";
import s from "./index.module.css";

export default function NotFoundPage() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();

  const fullPath = `${pathname}${search}${hash}`;

  const goBack = () => {
    // на случай, если истории нет —fallback на главную
    if (window.history.length > 1) navigate(-1);
    else navigate(routes.home);
  };

  return (
    <section className={s.wrap} aria-labelledby="nf-title">
      <div className={s.card}>
        <div className={s.emoji} aria-hidden>🧭</div>

        <h1 id="nf-title" className={s.title}>Page not found</h1>
        <p className={s.subtitle}>
          We couldn’t find the page you’re looking for.
        </p>

        <div className={s.badgeRow}>
          <span className={s.badgeLabel}>Requested URL:</span>
          <code className={s.badgePath} title={fullPath}>{fullPath}</code>
        </div>

        <div className={s.actions}>
          <button className={s.btn} onClick={goBack}>Go back</button>
          <Link className={`${s.btn} ${s.btnPrimary}`} to={routes.home}>Go to Home</Link>
          <Link className={s.btn} to={routes.cart}>View Cart</Link>
        </div>

        <p className={s.hint}>
          If you typed the address, make sure the spelling is correct.  
          You can also use navigation to find what you need.
        </p>
      </div>
    </section>
  );
}
