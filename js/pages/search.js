import { renderItemsQuery } from "../render/renderItems.js";


function getQueryParam(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
}

const container = document.querySelector(".all-search-results");

window.addEventListener('DOMContentLoaded', () => {
    document.getElementById("search-prompt").textContent = 'Showing matches for "' + getQueryParam('q') + '"';
    const query = getQueryParam('q');
    const type = getQueryParam('t');
    console.log("Search query:", query);
    console.log("Search type:", type);

    if (query) {
        renderItemsQuery(query, container, 0, 0, type);
    }
});