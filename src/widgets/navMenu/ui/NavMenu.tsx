import { NavLink } from 'react-router-dom';
import s from './NavMenu.module.css';
import { routes } from 'shared/config/routes';
import { useSelector } from 'react-redux';
import { selectCartTotals } from "entities/cart";


export function NavMenu() {
  const { count } = useSelector(selectCartTotals);

  return (
    <nav className={s.nav}>
      <div className={s.inner}>
        <NavLink to={routes.home} className={({isActive}) => isActive ? s.active : s.link}>Home</NavLink>
        <NavLink
          to={routes.cart}
          className={({ isActive }) => (isActive ? s.active : s.link)}
          aria-label={count > 0 ? `Cart (${count})` : "Cart"}
        >
          <span>Cart</span>
          {count > 0 && (
            <span className={s.badge} aria-hidden="true">
              {count > 99 ? "99+" : count}
            </span>
          )}
        </NavLink>
      </div>
    </nav>
  );
}
