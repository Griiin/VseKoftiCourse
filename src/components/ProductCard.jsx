import { Link } from 'react-router-dom';
import '../styles/product-card.css';

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-card_link">
        <div className="product-card_image-wrap">
          <img
            className="product-card_image"
            src={product.image}
            alt={product.name}
            loading="lazy"
          />
        </div>
        <h3 className="product-card_title">{product.name}</h3>
        <p className="product-card_price">
          {product.price.toLocaleString('ru-RU')} BYN
        </p>
      </Link>
    </article>
  );
}