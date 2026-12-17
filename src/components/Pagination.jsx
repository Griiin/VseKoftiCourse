import { useDispatch, useSelector } from 'react-redux';
import { setPage } from '../features/products/productsSlice';
import {
  selectTotalPages,
  selectCurrentPage,
  selectVisibleProducts,
} from '../features/products/selectors';
import '../styles/pagination.css';

// Вспомогательная функция для создания массива страниц с многоточиями
function getPageNumbers(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const delta = 2;
  const result = [];
  let lastPushed = 0;

  for (let i = 1; i <= total; i++) {
    const isEdge = i === 1 || i === total;
    const isNearCurrent = i >= current - delta && i <= current + delta;
    
    if (isEdge || isNearCurrent) {
      if (lastPushed && i - lastPushed === 2) result.push(lastPushed + 1);
      else if (lastPushed && i - lastPushed > 2) result.push('...');
      result.push(i);
      lastPushed = i;
    }
  }
  return result;
}

export default function Pagination() {
  const dispatch = useDispatch();
  const current = useSelector(selectCurrentPage);
  const total = useSelector(selectTotalPages);
  const visible = useSelector(selectVisibleProducts);
  const perPage = useSelector((s) => s.products.perPage);

  if (total <= 1) return null;

  const from = (current - 1) * perPage + 1;
  const to = Math.min(current * perPage, visible.length);
  const pages = getPageNumbers(current, total);

  return (
    <div className="pagination">
      <button
        className="pagination_btn"
        onClick={() => dispatch(setPage(current - 1))}
        disabled={current === 1}
      >
        ← Назад
      </button>

      {pages.map((p, idx) =>
        p === '...' ? (
          <span key={`dots-${idx}`} className="pagination_dots">...</span>
        ) : (
          <button
            key={p}
            className={`pagination_btn ${p === current ? 'is-active' : ''}`}
            onClick={() => dispatch(setPage(p))}
          >
            {p}
          </button>
        )
      )}

      <button
        className="pagination_btn"
        onClick={() => dispatch(setPage(current + 1))}
        disabled={current === total}
      >
        Вперёд →
      </button>

      <span className="pagination_info">
        {from}–{to} из {visible.length}
      </span>
    </div>
  );
}