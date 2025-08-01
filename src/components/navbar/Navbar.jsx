import React from "react";
import { useCart } from "../../pages/CartContext"; // justera sökvägen efter din struktur
import "./Navbar.css";

const Navbar = () => {
  const { cartItems } = useCart();

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src="/img/logot.jpg" alt="Matab logo" className="logo-image" />
        <span>Matab</span>
      </div>
      <ul className="navbar-menu">
        <li><a href="/">Hem</a></li>
        <li><a href="/Erbjudanden">Om Oss</a></li>
        <li><a href="/Kontakt">Kontakt</a></li>
        <li className="cart-link">
          <a href="/checkout">
            🛒 <span className="cart-count">{cartItems.length}</span>
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
