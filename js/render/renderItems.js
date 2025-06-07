import { filterAndSortByTitle, filterByGenre, filterByYear, sortByRating, sortOther } from '../utils/filter.js';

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
        return items;

        } catch (error) {
            console.error('Error fetching data:', error);
            return null;
        }
};

function defaultRender(item) {
    
    const div = document.createElement("div");
    div.className = "item-container";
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
        return;
    }

    try {
        const items = await fetchData(type);

        const filteredAll = filterAndSortByTitle(items, query)
        const filtered = limit > 0 ? filteredAll.slice(0, limit) : filteredAll;
        
        const ShowAllButton = document.createElement("button");
        ShowAllButton.className = "search-item-container search-results-button";
        ShowAllButton.type = "submit";
        ShowAllButton.setAttribute("aria-label", `See all results for ${query}`);
        ShowAllButton.innerHTML = `<p>See all results for "${query}"</p>`;
        
        container.innerHTML = "";
        
        if (filtered.length === 0) {
            container.appendChild(ShowAllButton);
            return;
        }

        filtered.forEach(item => {
            const element = renderFn > 0 ? searchbarRender(item) : defaultRender(item);
            container.appendChild(element);
        });

        if (renderFn > 0) {
            container.appendChild(ShowAllButton);
        };
    } catch (err) {
        console.error(err);
    }
}


export async function renderItemsFilters(filters = {}, container, type = "") {
    if (!url || !container) {
        console.error("URL or container is not defined.");
        return;
    }

    try {
        const items = await fetchData(type);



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
            const element = defaultRender(item);
            container.appendChild(element);
        });

    } catch (err) {
        console.error(err);
        container.textContent = `Couldn't find any ${typeName}s.`;
    }
}

