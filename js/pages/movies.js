import { renderItemsFilters } from '../render/renderItems.js';

const container = document.querySelector('.movies');

let filters = {};
function renderMovies(filters) {
    renderItemsFilters("http://localhost:3000/movies", filters, container, "movie");
}
function resetFilters() {
    document.getElementById('genre-filter').value = 'none';
    document.getElementById('year-filter').value = 'none';
    document.getElementById('rating-order').value = 'none';
    document.getElementById('other-order').value = 'none';
    filters = {};
}
window.addEventListener('DOMContentLoaded', () => {
    resetFilters();
    renderMovies();
});

window.addEventListener('change', (e) => {
    if (e.target.matches('#genre-filter, #year-filter')) {
        filters = {
            genre: document.getElementById('genre-filter')?.value || 'none',
            year: document.getElementById('year-filter')?.value || 'none',
        };
    }
    if (e.target.matches('#rating-order')) {
        filters.ratingOrder = document.getElementById('rating-order')?.value || 'none';
        filters.otherOrder = 'none';
        document.getElementById('other-order').value = 'none';
    }
    if (e.target.matches('#other-order')) {
        filters.otherOrder = document.getElementById('other-order')?.value || 'none';
        filters.ratingOrder = 'none';
        document.getElementById('rating-order').value = 'none';
    }
    renderMovies(filters);
});

const button = document.getElementById('reset-button');

button.addEventListener('click', () => {
    resetFilters();
    renderMovies();
});