import { renderItemsQuery } from "../render/renderItems.js";


function getQueryParam(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
}

const container = document.querySelector(".movies");

window.addEventListener('DOMContentLoaded', () => {
    document.getElementById("search-prompt").textContent = 'Showing matches for "' + getQueryParam('query') + '"';
    const query = getQueryParam('query');
    if (query) {
        renderItemsQuery("http://localhost:3000/movies", query, container, "movie");
    }
});