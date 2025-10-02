import { useDispatch, useSelector } from "react-redux";
import { selectCartLines, selectCartTotals, inc, dec, remove, clear } from "entities/cart";
import { routes } from "shared/config/routes";
import { Link } from "react-router-dom";
import { CartItemsList } from "features/cartItemsList";
import { Modal } from "shared/ui/modal/Modal";
import s from "./index.module.css";
import { useCallback, useState } from "react";

function fmt(amount: number, currency = "USD") {
  return new Intl.NumberFormat(undefined, { style: "currency", currency }).format(amount);
}

export default function CartPage() {
  const dispatch = useDispatch();
  const lines = useSelector(selectCartLines);
  const { subtotal, count } = useSelector(selectCartTotals);
  const [isModalOpen, setModalOpen] = useState(false);

  const handleInc = useCallback((id: number) => { dispatch(inc(id)); }, [dispatch]);
  const handleDec = useCallback((id: number) => { dispatch(dec(id)); }, [dispatch]);
  const handleRemove = useCallback((id: number) => { dispatch(remove(id)); }, [dispatch]);
  const handleClear = useCallback(() => { dispatch(clear()); }, [dispatch]);

  const handlePlaceOrder = useCallback(() => {
    setModalOpen(true);
    dispatch(clear());
  }, [dispatch]);

  const emptyView = (
    <>
      <p className={s.empty}>Your cart is empty.</p>
      <Link className={s.link} to={routes.home}>Continue shopping</Link>
    </>
  );

  return (
    <section className={s.container}>
      <h2 className={s.title}>Cart</h2>

      {lines.length === 0 ? (
        emptyView
      ) : (
        <>
          <CartItemsList
            lines={lines}
            onInc={handleInc}
            onDec={handleDec}
            onRemove={handleRemove}
          />

          <div className={s.summary}>
            <div><strong>Items:</strong> {count}</div>
            <div><strong>Total:</strong> {fmt(subtotal)}</div>
          </div>

          <div className={s.actions}>
            <button className={`${s.btn} ${s.btnDanger}`} onClick={handleClear}>
              Clear cart
            </button>
            <button className={s.btn} onClick={handlePlaceOrder}>
              Place order
            </button>
          </div>
        </>
      )}

      <Modal
        open={isModalOpen}
        onClose={() => setModalOpen(false)}
        title="🎉 Order placed!"
        footer={
          <>
            <button className={s.btn} onClick={() => setModalOpen(false)}>Close</button>
            <Link className={`${s.btn} ${s.btnPrimary}`} to={routes.home} onClick={() => setModalOpen(false)}>
              Continue shopping
            </Link>
          </>
        }
      >
        <p>
          Congratulations! Your order has been placed successfully.
        </p>
        <p style={{ marginTop: 8 }}>
          We’ve sent a confirmation email. You can continue shopping or close this message.
        </p>
      </Modal>
    </section>
  );
}
