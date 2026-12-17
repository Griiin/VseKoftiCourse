import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';

export default function ProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = useSelector((state) =>
    state.products.items.find((p) => p.id === Number(id))
  );

  const [selectedSize, setSelectedSize] = useState(
    product?.sizes ? product.sizes[0] : null
  );

  if (!product) {
    return (
      <div style={{ padding: '40px' }}>
        <h2>Товар не найден</h2>
        <Link to="/">← Вернуться в каталог</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, size: selectedSize }));
  };

  return (
    <div className="product-page">
      <Link to="/" className="product-page_back">
        ← Назад в каталог
      </Link>

      <div className="product-page_content">
        <div className="product-page_image-wrap">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-page_info">
          <h1>{product.name}</h1>
          <p className="product-page_price">
            {product.price.toLocaleString('ru-RU')} BYN
          </p>
          <p className="product-page_desc">{product.description}</p>

          {product.sizes && (
            <div className="product-page_sizes">
              <h3>Выберите размер:</h3>
              <div className="sizes-list">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className={`size-btn ${selectedSize === size ? 'is-active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button className="btn-primary" onClick={handleAddToCart}>
            Добавить в корзину
          </button>
        </div>
      </div>
    </div>
  );
}