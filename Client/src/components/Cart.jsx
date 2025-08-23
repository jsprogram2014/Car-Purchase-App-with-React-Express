import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, clearCart } from '../features/cart/cartSlice.js';
import { createSelector } from '@reduxjs/toolkit';
import { useNavigate } from 'react-router-dom';
import styles from './Cart.module.css';


const selectCartItemsArray = createSelector(
  (state) => state.cart.items,
  (itemsObj) => Object.values(itemsObj)
);


export default function Cart() {
  const items = useSelector(selectCartItemsArray);
  const d = useDispatch();
  const navigate = useNavigate();
  const total = items.reduce((sum, it) => sum + it.car.price * it.qty, 0);


  const handleCheckout = () => {
    d(clearCart());
    navigate('/checkout');
  };


  return (
    <div className={styles.cart}>
      <h3>Cart</h3>
      {items.length === 0 && <div className="muted">No items yet.</div>}


      <ul className={styles.cartList}>
        {items.map(({ car, qty }) => (
          <li key={car.id} className={styles.cartItem}>
            <div className={styles.ciMain}>
              <div className={styles.ciTitle}>{car.make} {car.model}</div>
              <div className={`${styles.ciSub} muted`}>${car.price.toLocaleString()} × {qty}</div>
            </div>
            <button className="btn btn-outline" onClick={() => d(removeFromCart(car.id))}>Remove</button>
          </li>
        ))}
      </ul>


      <div className={styles.cartTotal}>
        <span>Total</span>
        <strong>${total.toLocaleString()}</strong>
      </div>


      <button className="btn btn-primary w-full" disabled={items.length === 0} onClick={handleCheckout}>Checkout</button>
    </div>
  );
}