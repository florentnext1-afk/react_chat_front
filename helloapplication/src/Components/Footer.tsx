// src/Components/Footer/Footer.tsx
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <h2>Logo</h2>
        <p>0000</p>
      </div>
      <div>
        <h3>Menu</h3>
        <p>Home</p><p>Articles</p><p>Contact</p>
      </div>
      <div>
        <h3>Liens utiles</h3>
        <p>A propos</p><p>Contact</p><p>Aide</p>
      </div>
      <div>
        <h3>A propos</h3>
        <p>Site d'articles et d'actualités pour tous.</p>
      </div>
    </footer>
  );
}