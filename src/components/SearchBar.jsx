import { useDispatch, useSelector } from 'react-redux';
import { setSearch } from '../features/products/productsSlice';
import '../styles/search-bar.css';

export default function SearchBar() {
  const dispatch = useDispatch();
  const search = useSelector((state) => state.products.search);

  return (
    <input
      type="search"
      className="search-bar"
      placeholder="Поиск товаров..."
      value={search}
      onChange={(e) => dispatch(setSearch(e.target.value))}
    />
  );
}