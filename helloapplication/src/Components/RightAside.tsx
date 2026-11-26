// src/Components/RightAside/RightAside.tsx
import "./RightAside.css";

export default function RightAside() {
  const pubs = [1, 2, 3];
  return (
    <aside className="right-aside">
      <p className="label">Component (Right Aside)</p>
      <h2>Publicités</h2>
      {pubs.map((n) => (
        <div className="pub" key={n}>
          <div className="pub-img"></div>
          <p>Lorem ipsum dolor sit amet, consectetur.</p>
        </div>
      ))}
      <button className="btn-outline">Toutes les publicités</button>
    </aside>
  );
}