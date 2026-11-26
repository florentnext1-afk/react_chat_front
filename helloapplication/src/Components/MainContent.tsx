// src/Components/MainContent/MainContent.tsx
import "./MainContent.css";

export default function MainContent() {
  return (
    <main className="main-content">
      <div className="a-la-une">
        <p className="label">Component (Main Content)</p>
        <h1>A la Une</h1>
        <div className="image-placeholder"></div>
        <p className="texte">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <div className="icons">
          <span>🎥 Video</span>
          <span>🖼️ Image</span>
        </div>
      </div>

      <div className="commentaires">
        <h2>Commentaires</h2>
        <div className="comment">
          <div className="avatar"></div>
          <p>Super article, merci pour le partage !</p>
        </div>
      </div>
    </main>
  );
}