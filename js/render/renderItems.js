import { filterAndSortByTitle, filterByGenre, filterByYear, sortByRating, sortOther } from '../utils/filter.js';

/**
 * @param {string} url - The API endpoint to fetch items.
 * @param {string} query - The search query.
 * @param {HTMLElement} container - The DOM element to render into.
 * @param {string} typeName - Optional name for the item type ("movie", "show", etc.).
 * @param {function} renderFn - Optional custom render function.
 * @param {string} [typeName="item"] - The type of items to render, defaults to "item".
 * @param {object} filters - Optional filters to apply to the items.
 */

export async function renderItemsQuery(url, query, container, typeName = "item", renderFn = null) {
    if (!url || !container) {
        console.error("URL or container is not defined.");
        return;
    }

    if (!typeName) {
        console.warn("Type name is not defined. Defaulting to 'item'.");
        typeName = "item";
    }

    try {
        const res = await fetch(url);
        const items = await res.json();
        const filtered = filterAndSortByTitle(items, query);

        container.innerHTML = "";
        if (filtered.length === 0) {
            container.textContent = `There were no matches for your search term.`;
            return;
        }

        filtered.forEach(item => {
            const element = renderFn ? renderFn(item) : defaultRender(item);
            container.appendChild(element);
        });

    } catch (err) {
        console.error(err);
        container.textContent = `There were no matches for your search term.`;
    }
}

export async function renderItemsFilters(url, filters = {}, container, typeName = "item", renderFn = null) {
    if (!url || !container) {
        console.error("URL or container is not defined.");
        return;
    }

    if (!typeName) {
        console.warn("Type name is not defined. Defaulting to 'item'.");
        typeName = "item";
    }

    try {
        const res = await fetch(url);
        const items = await res.json();

        let filteredItems = items;

        if (filters.genre && filters.genre !== "none") {
            console.log("Filtering by genre:", filters.genre);
            filteredItems = filterByGenre(filteredItems, filters.genre);
        }
        if (filters.year && filters.year !== "none") {
            console.log("Filtering by year:", filters.year);
            filteredItems = filterByYear(filteredItems, filters.year);
        }
        if (filters.ratingOrder && filters.ratingOrder !== "none") {
            console.log("Sorting by rating:", filters.ratingOrder);
            filteredItems = sortByRating(filteredItems, filters.ratingOrder);
        }
        if (filters.otherOrder && filters.otherOrder !== "none") {
            console.log("Sorting by other criteria:", filters.otherOrder);
            filteredItems = sortOther(filteredItems, filters.otherOrder);
        }

        container.innerHTML = "";
        if (filteredItems.length === 0) {
            container.textContent = `No ${typeName}s found.`;
            return;
        }

        filteredItems.forEach(item => {
            const element = renderFn ? renderFn(item) : defaultRender(item);
            container.appendChild(element);
        });

    } catch (err) {
        console.error(err);
        container.textContent = `Couldn't find any ${typeName}s.`;
    }
}

function defaultRender(item) {
    
    const div = document.createElement("div");
    div.className = "movie-c";
    div.onclick = function () {
        window.location.href = `details.html?id=${item.id}`;
    };


    const img = document.createElement("img");
    img.src = item.poster || ""; 
    img.alt = item.title;

    const title = document.createElement("h2");
    title.textContent = item.title;

    div.appendChild(img);
    div.appendChild(title);

    return div;
}