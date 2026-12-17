import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { selectCartTotal, selectCartCount, clearCart } from '../features/cart/cartSlice';
import '../styles/checkout.css';
export default function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const total = useSelector(selectCartTotal);
  const count = useSelector(selectCartCount);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
  });
  
  const [isSuccess, setIsSuccess] = useState(false); 
  const [error, setError] = useState('');

  if (count === 0 && !isSuccess) {
    return (
      <div className="checkout-empty">
        <h2>Корзина пуста</h2>
        <p>Добавьте товары перед оформлением заказа.</p>
        <Link to="/" className="btn-primary">Перейти в каталог</Link>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 
    setError('');

    if (!formData.name.trim() || !formData.phone.trim() || !formData.address.trim()) {
      setError('Пожалуйста, заполните все поля.');
      return;
    }

   
    dispatch(clearCart());
    
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="checkout-success">
        <div className="checkout-success_icon">✓</div>
        <h2>Заказ успешно оформлен!</h2>
        <p>Спасибо за покупку, {formData.name}.</p>
        <p>Наш менеджер свяжется с вами по номеру {formData.phone}.</p>
        <button onClick={() => navigate('/')} className="btn-primary">
          Вернуться в каталог
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>Оформление заказа</h1>

      <div className="checkout-layout">
        {/* Левая часть — форма */}
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Данные получателя</h2>

          {error && <div className="checkout-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="name">Имя и фамилия</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Иван Иванов"
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Телефон</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+375 (33) △△△-◔◔-◻◻"
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Адрес доставки</label>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows="3"
              placeholder="Город, улица, дом, квартира"
            />
          </div>

          <button type="submit" className="btn-primary checkout-submit">
            Подтвердить заказ
          </button>
        </form>

        <aside className="checkout-summary">
          <h2>Ваш заказ</h2>
          <div className="checkout-summary_row">
            <span>Товаров:</span>
            <b>{count} шт.</b>
          </div>
          <div className="checkout-summary_row">
            <span>Сумма:</span>
            <b>{total.toLocaleString('ru-RU')} BYN</b>
          </div>
          <div className="checkout-summary_row">
            <span>Доставка:</span>
            <b>Бесплатно</b>
          </div>
          <hr />
          <div className="checkout-summary_row checkout-summary_total">
            <span>К оплате:</span>
            <b>{total.toLocaleString('ru-RU')} BYN</b>
          </div>
        </aside>
      </div>
    </div>
  );
}