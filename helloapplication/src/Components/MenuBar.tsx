// src/Components/MenuBar/MenuBar.tsx
import "./MenuBar.css";

export default function MenuBar() {
  return (
    <header className="menubar">
      <div className="logo">Logo</div>
      <nav>
        <a href="#">Home</a>
        <a href="#">articles</a>
        <a href="#">a propos</a>
        <a href="#">contact</a>
      </nav>
      <button className="btn-connexion">→ Connexion</button>
    </header>
  );
}