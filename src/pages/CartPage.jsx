import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  selectCartItems,
  selectCartTotal,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from '../features/cart/cartSlice';

export default function CartPage() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();

  if (items.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 0' }}>
        <h2>Корзина пуста</h2>
        <Link to="/" className="btn-primary" style={{ display: 'inline-block', marginTop: '20px', width: 'auto' }}>
          Перейти в каталог
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Корзина</h1>
      <div className="cart-list">
        {items.map((item) => (
          <div key={`${item.id}-${item.size}`} className="cart-item">
            <img src={item.image} alt={item.name} className="cart-item_img" />
            
            <div className="cart-item_info">
              <h3>{item.name}</h3>
              {item.size && <p className="cart-item_size">Размер: {item.size}</p>}
              <p className="cart-item_price">{item.price.toLocaleString('ru-RU')} BYN</p>
            </div>

            <div className="cart-item_controls">
              <div className="qty-controls">
                <button onClick={() => dispatch(decreaseQuantity({ id: item.id, size: item.size }))}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => dispatch(increaseQuantity({ id: item.id, size: item.size }))}>+</button>
              </div>
              <button 
                className="btn-remove"
                onClick={() => dispatch(removeFromCart({ id: item.id, size: item.size }))}
              >
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>Итого: {total.toLocaleString('ru-RU')} BYN</h3>
        <Link to="/checkout" className="btn-primary" style={{ display: 'block', textAlign: 'center' }}>
          Перейти к оформлению
        </Link>
      </div>
    </div>
  );
}