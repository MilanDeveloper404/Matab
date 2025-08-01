import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-container">
      <h1>Kontakta Support</h1>
      <p>Behöver du hjälp? Vårt supportteam finns här för dig varje dag mellan 08:00 och 20:00.</p>

      <div className="contact-buttons">
        <a href="mailto:support@matab.se" className="contact-button email">📧 Maila oss</a>
        <a href="tel:+46701234567" className="contact-button phone">📞 Ring support</a>
      </div>

      <div className="contact-info">
        <p><strong>Mail:</strong> support@matab.se</p>
        <p><strong>Telefon:</strong> +46 70 123 45 67</p>
        <p><strong>Adress:</strong> Matab AB, Matgatan 5, 123 45 Stockholm</p>
      </div>
    </div>
  );
};

export default Contact;
