// src/components/Stars.jsx
import '../styles/Stars.css';

function Stars({ count = 100 }) {
  const stars = Array.from({ length: count }).map((_, i) => {
    const left = Math.random() * 100;
    const top = Math.random() * 100;
    const size = Math.random() * 6 + 4;
    const delay = Math.random() * 3;
    const colors = ['#ff000034', '#ff00ff', '#00ff00', '#00ffff', '#ffff00'];
    const color = colors[Math.floor(Math.random() * colors.length)];

    return (
      <div
        key={i}
        className="star"
        style={{
          left: `${left}%`,
          top: `${top}%`,
          width: `${size}px`,
          height: `${size}px`,
          animationDelay: `${delay}s`,
          background: color,
        }}
      ></div>
    );
  });

  return <>{stars}</>;
}

export default Stars;
