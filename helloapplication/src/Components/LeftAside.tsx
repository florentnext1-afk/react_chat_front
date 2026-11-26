// src/Components/LeftAside/LeftAside.tsx
import "./LeftAside.css";

export default function LeftAside() {
  return (
    <aside className="left-aside">
      <p className="label">Component (Left Aside)</p>
      <h2>Derniers articles</h2>
      <div className="lines"><span></span><span></span><span></span></div>
      <div className="lines"><span></span><span></span><span></span></div>
      <div className="lines"><span></span><span></span><span></span></div>
      <button className="btn-outline">Tous les articles</button>
    </aside>
  );
}