import { filterAndSortByTitle, filterByGenre, filterByYear, sortItems } from '../utils/filter.js';

/**
 * @param {object} url - The API endpoint to fetch items.
 * @param {string} query - The search query.
 * @param {HTMLElement} container - The DOM element to render into.
 * @param {function} renderFn - Optional custom render function.
 * @param {object} filters - Optional filters to apply to the items.
 */


const url = {
    mv: "http://localhost:3000/movies",
    tv: "http://localhost:3000/tvshows"
};

const fetchData = async (type) => {
    let items = [];

    try {
        if (type === 'tv') {
            const res = await fetch(url.tv);
            items = await res.json();
        } else if (type === 'mv') {
            const res = await fetch(url.mv);
            items = await res.json();
        } else {
            const [tvRes, mvRes] = await Promise.all([
                fetch(url.tv),
                fetch(url.mv)
            ]);
            const [tvItems, mvItems] = await Promise.all([
                tvRes.json(),
                mvRes.json()
            ]);
            items = [...tvItems, ...mvItems];
        }

        if (!Array.isArray(items)) {
            console.error("Expected an array from fetchData, but got:", items);
            return null;
        }

        return items;

        } catch (error) {
            console.error('Error fetching data:', error);
            return null;
        }
};

function gridRender(item) {
    const div = document.createElement("div");
    div.className = "item-container-grid";
    div.onclick = function () {
        window.location.href = `details.html?id=${item.id}`;
    };


    const img = document.createElement("img");
    img.src = item.poster || ""; 
    img.onerror = function () {
        console.warn(`Poster not found for item with ID: ${item.id}`);
        this.alt = "Poster not available";
        this.srcset = "";
    };
    img.alt = item.title;
    const title = document.createElement("h2");
    title.textContent = item.title;

    div.appendChild(img);
    div.appendChild(title);

    return div;
}

function detailedRender(item) {
    const div = document.createElement("div");
    div.className = "item-container-detailed";
    div.onclick = function () {
        window.location.href = `details.html?id=${item.id}`;
    };
    const writers = (() => {
        if (item.writers && item.writers.length > 1) {
            return `<p><strong>Writers:</strong> ${item.writers.join(", ")}</p>`;
        } else if (item.writers && item.writers.length === 1) {
            return `<p><strong>Writer:</strong> ${item.writers[0]}</p>`;
        } else {
            return `<p><strong>Writers:</strong> N/A</p>`;
        }
    })();
    div.innerHTML = `
        <div class="item-header">
            <div class="item-poster">
                <img src="${item.poster}" alt="${item.title}">
            </div>
            <div class="item-details">
                <h3>${item.title}</h3>
                <div class="item-metadata">
                    <p>${item.year}</p>
                    <p>${item.runtime}</p>
                    <p>${item.certification}</p>
                </div>
                <span class="item-rating">
                    <svg class="icon" width="12" height="12" version="1.0" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 64 64" enable-background="new 0 0 64 64" xml:space="preserve" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill="#231F20" d="M62.799,23.737c-0.47-1.399-1.681-2.419-3.139-2.642l-16.969-2.593L35.069,2.265 C34.419,0.881,33.03,0,31.504,0c-1.527,0-2.915,0.881-3.565,2.265l-7.623,16.238L3.347,21.096c-1.458,0.223-2.669,1.242-3.138,2.642 c-0.469,1.4-0.115,2.942,0.916,4l12.392,12.707l-2.935,17.977c-0.242,1.488,0.389,2.984,1.62,3.854 c1.23,0.87,2.854,0.958,4.177,0.228l15.126-8.365l15.126,8.365c0.597,0.33,1.254,0.492,1.908,0.492c0.796,0,1.592-0.242,2.269-0.72 c1.231-0.869,1.861-2.365,1.619-3.854l-2.935-17.977l12.393-12.707C62.914,26.68,63.268,25.138,62.799,23.737z"></path></g></svg>
                    <p>${item.rating || "N/A"}</p>
                </span>
            </div>
        </div>
        <div class="item-description">
            <p>${item.description || "No description available."}</p>
        </div>
        <div class="item-crew">
            <p><strong>Director:</strong> ${item.director || "N/A"}</p>
            ${writers}
            <p><strong>Stars:</strong> ${item.stars ? item.stars.join(", ") : "N/A"}</p>
        </div>
    `;
    return div;
}

function compactRender(item) {
    const div = document.createElement("div");
    div.className = "item-container-compact";
    div.onclick = function () {
        window.location.href = `details.html?id=${item.id}`;
    };
    div.innerHTML = `
        <div class="item-poster">
            <img src="${item.poster}" alt="${item.title}">
        </div>
        <div class="item-details">
            <h3>${item.title}</h3>
            <div class="item-metadata">
                <p>${item.year}</p>
                <p>${item.runtime}</p>
                <p>${item.certification}</p>
            </div>
            <span class="item-rating">
                <svg class="icon" width="12" height="12" version="1.0" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 64 64" enable-background="new 0 0 64 64" xml:space="preserve" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill="#231F20" d="M62.799,23.737c-0.47-1.399-1.681-2.419-3.139-2.642l-16.969-2.593L35.069,2.265 C34.419,0.881,33.03,0,31.504,0c-1.527,0-2.915,0.881-3.565,2.265l-7.623,16.238L3.347,21.096c-1.458,0.223-2.669,1.242-3.138,2.642 c-0.469,1.4-0.115,2.942,0.916,4l12.392,12.707l-2.935,17.977c-0.242,1.488,0.389,2.984,1.62,3.854 c1.23,0.87,2.854,0.958,4.177,0.228l15.126-8.365l15.126,8.365c0.597,0.33,1.254,0.492,1.908,0.492c0.796,0,1.592-0.242,2.269-0.72 c1.231-0.869,1.861-2.365,1.619-3.854l-2.935-17.977l12.393-12.707C62.914,26.68,63.268,25.138,62.799,23.737z"></path></g></svg>
                <p>${item.rating || "N/A"}</p>
            </span>
        </div>
    `;
    return div;
}


function searchbarRender(item) {
    const div = document.createElement("div");
    div.className = "search-item-container";
    div.onclick = function () {
        window.location.href = `details.html?id=${item.id}`;
    };
    div.innerHTML = `
        <div class="search-item">
            <div class="search-item-poster">
                <img src="${item.poster}" alt="${item.title}">
            </div>
            <div class="search-item-details">
                <h2>${item.title}</h2>
                <p>${item.year}</p>
            </div>
        </div>
    `;
    return div;
}

export async function renderItemsQuery(query, container, renderFn = 0, limit = 0, type = "") {
    if (!url || !container) {
        console.error("URL or container is not defined.");
        return false;
    }

    try {
        const items = await fetchData(type);

        const filteredAll = filterAndSortByTitle(items, query)
        const filtered = limit > 0 ? filteredAll.slice(0, limit) : filteredAll;
        
        container.innerHTML = "";
        
        if (filtered.length === 0 & renderFn !== 3) {
            return false;
        }

        filtered.forEach(item => {
            const element = (() => {
                if (renderFn === 0) {
                    return gridRender(item);
                }
                if (renderFn === 1) {
                    return compactRender(item);
                }
                if (renderFn === 2) {
                    return detailedRender(item);
                }
                if (renderFn === 3) {
                    return searchbarRender(item);
                }
            })();
            container.appendChild(element);
        });

        if (renderFn === 3) {
            const ShowAllButton = document.createElement("button");
            ShowAllButton.className = "search-item-container search-results-button";
            ShowAllButton.type = "submit";
            ShowAllButton.setAttribute("aria-label", `See all results for ${query}`);
            ShowAllButton.innerHTML = `<p>See all results for "${query}"</p>`;
            container.appendChild(ShowAllButton);
        };
        return true;
    } catch (err) {
        console.error(err);
        return false;
    }
}


export async function renderItemsFilters(filters = {}, container, renderFn = 0, type = "") {
    if (!url || !container) {
        console.error("URL or container is not defined.");
        return false;
    }

    try {
        const items = await fetchData(type);
        let filteredItems = items;

        if (filters.genre && filters.genre.size > 0) {
            console.log("Filtering by genre set:", filters.genre);
            filteredItems = filterByGenre(filteredItems, filters.genre);
        }
        if (filters.year && filters.year !== "") {
            console.log("Filtering by year:", filters.year);
            filteredItems = filterByYear(filteredItems, filters.year);
        }
        if (filters.sort && filters.sort !== "") {
            console.log("Sorting items by:", filters.sort);
            filteredItems = sortItems(filteredItems, filters.sort);
        }

        container.innerHTML = "";
        if (filteredItems.length === 0) {
            return false;
        }

        filteredItems.forEach(item => {
            const element = (() => {
                if (renderFn === 0) {
                    return gridRender(item);
                }
                if (renderFn === 1) {
                    return compactRender(item);
                }
                if (renderFn === 2) {
                    return detailedRender(item);
                }
            })();
            container.appendChild(element);
        });
        return true;
    } catch (err) {
        console.error(err);
        return false;
    }
}

