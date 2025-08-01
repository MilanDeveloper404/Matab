import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      <h1>Om Matab</h1>
          <p>
        Välkommen till Matab – en modern matbutik online med hjärtat i Sverige.
        Vi grundades med ett tydligt uppdrag: att göra matinköp enklare, mer tillgängliga och mer hållbara för alla.
        Vår resa började med en idé om att kombinera teknik med omtanke, och idag erbjuder vi ett brett sortiment av livsmedel, färskvaror och dagligvaror, levererade direkt till din dörr.
      </p>

      <p>
        På Matab tror vi på att förenkla vardagen. Därför har vi byggt en användarvänlig plattform som gör det snabbt och smidigt att handla hem dina favoritprodukter – oavsett om du sitter i soffan, är på språng eller står vid köksbänken.
        Med smarta funktioner som inköpslistor, favoritprodukter och automatiska leveranser sparar du både tid och energi.
      </p>

      <p>
        Vi värnar om kvalitet och hållbarhet. Vårt sortiment består till stor del av lokalproducerade varor, ekologiska alternativ och miljövänliga förpackningar.
        Vi arbetar nära med svenska bönder och leverantörer för att säkerställa att maten du får hem är färsk, ansvarsfullt producerad och alltid av högsta standard.
      </p>

      <p>
        Vårt team består av matentusiaster, teknikutvecklare och kundserviceproffs – alla med ett gemensamt mål: att ge dig en positiv matupplevelse varje gång du handlar hos oss.
        Vi lyssnar på våra kunder, utvecklar ständigt nya funktioner och är stolta över att vara en del av din vardag.
      </p>

      <div className="about-highlights">
        <div className="highlight">
          <h3>🛒 Smidiga beställningar</h3>
          <p>Handla enkelt via mobilen eller datorn, när som helst på dygnet.</p>
        </div>
        <div className="highlight">
          <h3>🚚 Snabba leveranser</h3>
          <p>Vi levererar maten direkt till din dörr – snabbt och hållbart.</p>
        </div>
        <div className="highlight">
          <h3>💚 Lokalt & hållbart</h3>
          <p>Vi prioriterar lokalproducerat och klimatsmarta val.</p>
        </div>
      </div>
    </div>
  );
};

export default About;
