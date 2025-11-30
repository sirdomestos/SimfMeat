import "./App.css";
import "./Contents.css";

export default function ProductCard({ name, image }) { // image — это строка '/images/product-1.jpg'
  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-image" />
      <div className="product-name">{name}</div>
    </div>
  );
};