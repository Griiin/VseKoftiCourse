import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div style={{ textAlign: 'center', padding: '60px 20px' }}>
      <h1 style={{ fontSize: 64, margin: 0 }}>404</h1>
      <p style={{ fontSize: 18, color: '#666' }}>Такой страницы не существует</p>
      <Link to="/" style={{ color: '#2b6cb0', fontSize: 16 }}>
        Вернуться в каталог
      </Link>
    </div>
  );
}