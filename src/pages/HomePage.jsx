import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, setPage } from '../features/products/productsSlice'; // Добавили setPage
import {
  selectPaginatedProducts,
  selectTotalPages,
  selectCurrentPage,
  selectVisibleProducts,
} from '../features/products/selectors';
import ProductCard from '../components/ProductCard';
import Filters from '../components/Filters';
import Pagination from '../components/Pagination';
import '../styles/home.css';

export default function HomePage() {
  const dispatch = useDispatch();
  const status = useSelector((s) => s.products.status);
  const error = useSelector((s) => s.products.error);
  
  const products = useSelector(selectPaginatedProducts); // Товары только текущей страницы
  const visibleCount = useSelector(selectVisibleProducts).length; // Общее кол-во найденных
  const totalPages = useSelector(selectTotalPages);
  const currentPage = useSelector(selectCurrentPage);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchProducts());
  }, [status, dispatch]);

  useEffect(() => {
    if (currentPage > totalPages) dispatch(setPage(totalPages));
  }, [currentPage, totalPages, dispatch]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  if (status === 'loading' || status === 'idle') {
    return <p className="home_message">Загрузка каталога...</p>;
  }
  if (status === 'failed') {
    return <p className="home_message home_message--error">Ошибка: {error}</p>;
  }

  return (
    <section>
      <h1 className="home_title">Каталог</h1>
      
      <Filters />

      {visibleCount === 0 ? (
        <div className="home_message">
          По вашему запросу ничего не найдено.
        </div>
      ) : (
        <>
          <div className="product-grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          
          <Pagination />
        </>
      )}
    </section>
  );
}