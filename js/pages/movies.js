import { renderItems } from '../render/renderItems.js';
import { setupSearch } from '../utils/setupSearch.js';

const container = document.querySelector('.movies');

function renderMovies(query = "") {
    renderItems("http://localhost:3000/movies", query, container, "movie");
}

window.addEventListener('DOMContentLoaded', () => {
    setupSearch('#movie-search', renderMovies);
});
