import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../features/cart/cartSlice';
import SearchBar from './SearchBar';
import '../styles/header.css';

const CartIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1"></circle>
    <circle cx="20" cy="21" r="1"></circle>
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
  </svg>
);

export default function Header() {
  const cartCount = useSelector(selectCartCount);

  return (
    <header className="header">
      <div className="header_inner">
        
        <Link to="/" className="header_logo">
          VseKofti
        </Link>

        <div className="header_search-wrapper">
          <SearchBar />
        </div>

        <NavLink 
          to="/cart" 
          className={({ isActive }) => `header_icon-link ${isActive ? 'is-active' : ''}`}
        >
          <CartIcon />
          {cartCount > 0 && <span className="header_badge">{cartCount}</span>}
        </NavLink>

      </div>
    </header>
  );
}