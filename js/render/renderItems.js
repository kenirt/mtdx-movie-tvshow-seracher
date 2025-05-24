import { filterAndSortByTitle } from '../utils/filter.js';

/**
 * @param {string} url - The API endpoint to fetch items.
 * @param {string} query - The search query.
 * @param {HTMLElement} container - The DOM element to render into.
 * @param {string} typeName - Optional name for the item type ("movie", "show", etc.).
 * @param {function} renderFn - Optional custom render function.
 */

export async function renderItems(url, query, container, typeName = "item", renderFn = null) {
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
            container.textContent = `No ${typeName}s found.`;
            return;
        }

        filtered.forEach(item => {
            const element = renderFn ? renderFn(item) : defaultRender(item);
            container.appendChild(element);
        });

    } catch (err) {
        console.error(err);
        container.textContent = `Error loading ${typeName}s.`;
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