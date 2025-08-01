import React from "react";
import { useCart } from "./CartContext";
import "./Checkout.css";

const Checkout = () => {
  const { cartItems, removeFromCart, clearCart } = useCart();
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="checkout-container">
      <h2 className="checkout-title">Din kundkorg</h2>
      {cartItems.length === 0 ? (
        <p className="cart-empty">Din kundkorg är tom.</p>
      ) : (
        <>
          <ul className="cart-item-list">
            {cartItems.map((item, index) => (
              <li key={index} className="cart-item">
                <span>{item.name}</span>
                <span>{item.price} kr</span>
                <button
                  className="remove-button"
                  onClick={() => removeFromCart(index)}
                >
                  Ta bort
                </button>
              </li>
            ))}
          </ul>
          <p className="total-price">Totalt: {total} kr</p>
          <button className="clear-button" onClick={clearCart}>
            Betala & Töm kundkorg
          </button>
        </>
      )}
    </div>
  );
};

export default Checkout;
