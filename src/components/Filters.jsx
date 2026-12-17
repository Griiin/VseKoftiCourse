import { useDispatch, useSelector } from 'react-redux';
import {
  setCategory, setPriceRange, setSortBy, resetFilters
} from '../features/products/productsSlice';
import { selectCategories, selectActiveFiltersCount } from '../features/products/selectors';
import '../styles/filters.css';

export default function Filters() {
  const dispatch = useDispatch();
  const categories = useSelector(selectCategories);
  const activeCount = useSelector(selectActiveFiltersCount);
  
  const { category, priceMin, priceMax, sortBy } = useSelector((s) => s.products);

  return (
    <div className="filters">
      <div className="filters_group">
        <select
          value={category}
          onChange={(e) => dispatch(setCategory(e.target.value))}
          className="filters_select"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c === 'all' ? 'Все категории' : c}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => dispatch(setSortBy(e.target.value))}
          className="filters_select"
        >
          <option value="default">По умолчанию</option>
          <option value="price-asc">Цена: по возрастанию</option>
          <option value="price-desc">Цена: по убыванию</option>
          <option value="name">По названию (А-Я)</option>
        </select>
      </div>

      <div className="filters_group">
        <input
          type="number"
          placeholder="Цена от"
          className="filters_input"
          value={priceMin ?? ''}
          onChange={(e) => dispatch(setPriceRange({
            min: e.target.value ? Number(e.target.value) : null,
            max: priceMax,
          }))}
        />
        <input
          type="number"
          placeholder="Цена до"
          className="filters_input"
          value={priceMax ?? ''}
          onChange={(e) => dispatch(setPriceRange({
            min: priceMin,
            max: e.target.value ? Number(e.target.value) : null,
          }))}
        />
      </div>

      {activeCount > 0 && (
        <button className="filters_reset" onClick={() => dispatch(resetFilters())}>
          ✕ Сбросить фильтры ({activeCount})
        </button>
      )}
    </div>
  );
}