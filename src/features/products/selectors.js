import { createSelector } from '@reduxjs/toolkit';

const selectProductsState = (state) => state.products;

export const selectCategories = createSelector(
  [(state) => state.products.items],
  (items) => {
    const categories = new Set(items.map((p) => p.category));
    return ['all', ...Array.from(categories)];
  }
);

export const selectVisibleProducts = createSelector(
  [selectProductsState],
  ({ items, search, category, priceMin, priceMax, sortBy }) => {
    let result = [...items];

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter((p) => p.name.toLowerCase().includes(q));
    }

    if (category !== 'all') {
      result = result.filter((p) => p.category === category);
    }

    if (priceMin != null) result = result.filter((p) => p.price >= priceMin);
    if (priceMax != null) result = result.filter((p) => p.price <= priceMax);

    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }
);

export const selectActiveFiltersCount = createSelector(
  [selectProductsState],
  ({ search, category, priceMin, priceMax }) => {
    let count = 0;
    if (search.trim()) count++;
    if (category !== 'all') count++;
    if (priceMin != null || priceMax != null) count++;
    return count;
  }
);
export const selectTotalPages = createSelector(
  [selectVisibleProducts, (state) => state.products.perPage],
  (visible, perPage) => Math.max(1, Math.ceil(visible.length / perPage))
);
export const selectCurrentPage = createSelector(
  [selectTotalPages, (state) => state.products.currentPage],
  (totalPages, currentPage) => Math.min(currentPage, totalPages)
);
export const selectPaginatedProducts = createSelector(
  [selectVisibleProducts, selectCurrentPage, (state) => state.products.perPage],
  (visible, page, perPage) => {
    const start = (page - 1) * perPage;
    return visible.slice(start, start + perPage);
  }
);