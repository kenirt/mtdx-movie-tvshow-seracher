import { renderItemsFilters, renderItemsQuery} from '../render/renderItems.js';


function getQueryParam(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
}

function setupViewSwitcher({ container, query, filters, viewType, type, mode }) {
    document.querySelectorAll(".view-options .general-button").forEach(button => {
        button.addEventListener("click", async () => {
            const selectedView = parseInt(button.getAttribute("data-value"), 10);
            if (selectedView !== viewType) {
                viewType = selectedView;
                if (mode === "search" && query) {
                    await renderItemsQuery(query, container, viewType, 0, type);
                } else {
                    await renderItems(filters, container, viewType, type);
                }
            }
        });
    });
}

async function renderItems(filters, container, viewType, type) {
    const success = await renderItemsFilters(filters, container, viewType, type);
    if (!success) {
        const noResults = document.createElement("h2");
        noResults.textContent = type === "mv" ? "There are no movies that matched your filters." : "There are no TV shows that matched your filters.";
        container.appendChild(noResults);
    }
    return success;
}

async function renderItemsInitial(query, container, type, filters) {
    const queryContainer = document.getElementById("query");
    const optionsContainer = document.getElementById("options");
    const bar = document.getElementById("bar");

    const noResults = document.createElement("h2");
    try {
        if (query) {
            const success = await renderItemsQuery(query, container, 2, 0, type);
            if (!success) {
                const noResults = document.createElement("h2");
                bar.classList.add("hidden");
                noResults.textContent = type
                    ? `There are no ${type === "mv" ? "movies" : "TV shows"} that matched your query.`
                    : `No results found for "${query}"`;
                container.appendChild(noResults);
                return { rendered: false, fromQuery: true, error: false }; // Indicate that query results were not rendered
            } else {
                queryContainer.textContent = 'Showing matches for "' + query + '"';
                queryContainer.classList.remove("hidden");
            }
            return { rendered: true, fromQuery: true, error: false }; // Indicate that query results were rendered so there is nothing else to do :)
        } else {
            const success = await renderItems(filters, container, 0, type);
            optionsContainer.classList.remove("hidden");
            if (!success) {
                console.warn("No results found for the initial render with filters:", filters);
            }
            return { rendered: true, fromQuery: false, error: false }; // Indicate that initial filters were applied and rendered
        }
    } catch (error) {
        console.error("Error rendering items:", error);
        noResults.textContent = "An error occurred while fetching results. Please try again later.";
        container.appendChild(noResults);
        return { rendered: false, error: true }; // Indicate that an error occurred during rendering
    }
}

document.addEventListener("DOMContentLoaded", async () => {
    const container = document.querySelector('.results');
    const type = getQueryParam('t') || "";
    const query = getQueryParam('q') || "";
    let filters = {
        year: getQueryParam('y') || "",
        genre: getQueryParam('g') ? new Set(getQueryParam('g').split(',')) : new Set(),
        sort: getQueryParam('s') || "",
    }

    const result = await renderItemsInitial(query, container, type, filters);

    if (result.error) {
        console.error("An error occurred during the initial render. Check console for details.");
        return; // Stop further execution if there was an error
    }
    if (!result.rendered) {
        return; // If nothing was rendered, we don't need to proceed further
    }
    // If we reach here, it means items were rendered successfully
    console.log("Items rendered successfully");
    let mode = result.fromQuery ? "search" : "filtered";
    let viewType = result.fromQuery ? 2 : 0; // Default view type for query is 2, for filters is 0
    setupViewSwitcher({ container, query, filters, viewType, type, mode });

    if (!result.fromQuery) {
        // If we are in filter mode, set up the filter options



        // Set up year options
        const yearOptions = document.querySelectorAll(".year-item");
        const yearSelected = document.getElementById("year-selected");
        const yearContainer = document.getElementById("year-options");
        const yearButton = document.getElementById("year-filter-button");
        const yearArrow = document.querySelectorAll("#year-filter-button .arrow-icon");

        // Toggle dropdown
        yearButton.addEventListener("click", () => {
            yearContainer.classList.toggle("hidden");
            console.log("Dropdown toggled");
            yearArrow.forEach(icon => {
                icon.classList.toggle("rotate-180");
            });
            yearButton.blur(); // Remove focus from the button
        });

        // Handle selection
        yearOptions.forEach(option => {
            const value = option.getAttribute("data-value");
            const text = option.querySelector("span").textContent;
            // Set initial selection based on filters
            if (option.getAttribute("data-value") === filters.year) {
                option.classList.add("selected");
                yearSelected.textContent = text;
                yearSelected.setAttribute("data-value", value);
            } else if (filters.year === "") {
                yearSelected.textContent = "Decade";
            }
            option.addEventListener("click", () => {
                filters.year = value; // Update the filter object
                if (value === "") {
                    yearSelected.textContent = "Decade";
                } else {
                    yearSelected.textContent = text;
                }
                yearSelected.setAttribute("data-value", value);
                yearOptions.forEach(opt => opt.classList.remove("selected"));
                option.classList.add("selected");
                yearContainer.classList.add("hidden"); // Close dropdown after selection
                yearArrow.forEach(icon => {
                    icon.classList.remove("rotate-180");
                });
            });
        });

        // Close dropdown when clicking outside
        document.addEventListener("click", (e) => {
            if (!yearButton.contains(e.target) && !yearContainer.contains(e.target)) {
                yearContainer.classList.add("hidden");
                yearArrow.forEach(icon => {
                    icon.classList.remove("rotate-180");
                });
            }
        });



        // Set up genre options
        const genreOptions = document.querySelectorAll(".genre-item");
        const genreDefault = document.getElementById("genre-default");
        const genreContainer = document.getElementById("genre-options");
        const genreButton = document.getElementById("genre-filter-button");
        const genreArrow = document.querySelectorAll("#genre-filter-button .arrow-icon");

        // Toggle dropdown
        genreButton.addEventListener("click", () => {
            genreContainer.classList.toggle("hidden");
            console.log("Dropdown toggled");
            genreArrow.forEach(icon => {
                icon.classList.toggle("rotate-180");
            });
            genreButton.blur(); // Remove focus from the button
        });

        // Handle selection (multiple selection)
        genreOptions.forEach(option => {
            const value = option.getAttribute("data-value");
            // Set initial selection based on filters
            if (filters.genre.has(value)) {
                option.classList.add("selected");
                console.log("Selected genre:", value);
            } else if (filters.genre.size === 0 && value === "") {
                genreDefault.classList.add("selected");
                console.log("Default genre selected");
            } else {
                option.classList.remove("selected");
            }
            option.addEventListener("click", () => {
                if (value === "") {
                    // Reset selection
                    filters.genre.clear();
                    genreOptions.forEach(opt => opt.classList.remove("selected"));
                    genreDefault.classList.add("selected");

                } else {
                    genreDefault.classList.remove("selected");
                    // Toggle selection
                    if (filters.genre.has(value)) {
                        filters.genre.delete(value);
                        option.classList.remove("selected");
                        console.log("Deselected genre:", value);
                        console.log("Selected genres:", Array.from(filters.genre));

                        // If no genres are selected, show the default option
                        if (filters.genre.size === 0) {
                            genreDefault.classList.add("selected");
                        }
                    } else {
                        filters.genre.add(value);
                        option.classList.add("selected");
                        console.log("Selected genres:", Array.from(filters.genre));
                    }
                }
                
            });
        });
        // Close dropdown when clicking outside
        document.addEventListener("click", (e) => {
            if (!genreButton.contains(e.target) && !genreContainer.contains(e.target)) {
                genreContainer.classList.add("hidden");
                genreArrow.forEach(icon => {
                    icon.classList.remove("rotate-180");
                });
            }
        });



        // Sort options
        const sortOptions = document.querySelectorAll(".sort-item");
        const sortSelected = document.getElementById("sort-selected");
        const sortContainer = document.getElementById("sort-options");
        const sortButton = document.getElementById("sort-button");
        const sortArrow = document.querySelectorAll("#sort-button .arrow-icon");

        // Toggle dropdown
        sortButton.addEventListener("click", () => {
            sortContainer.classList.toggle("hidden");
            console.log("Dropdown toggled");
            sortArrow.forEach(icon => {
                icon.classList.toggle("rotate-180");
            });
            sortButton.blur(); // Remove focus from the button
        });
        
        // Handle selection
        sortOptions.forEach(option => {
            const value = option.getAttribute("data-value");
            const text = option.querySelector("span").textContent;

            // Set initial selection based on filters
            if (value === filters.sort) {
                option.classList.add("selected");
                sortSelected.textContent = text;
                sortSelected.setAttribute("data-value", value);
            } else if (filters.sort === "") {
                sortSelected.textContent = "Sort by";
            }
            option.addEventListener("click", () => {
                filters.sort = value; // Update the filter object
            
                sortSelected.textContent = text;
                sortSelected.setAttribute("data-value", value);
            
                sortOptions.forEach(opt => opt.classList.remove("selected"));
                option.classList.add("selected");
            
                sortContainer.classList.add("hidden"); // Close dropdown after selection
                sortArrow.forEach(icon => {
                    icon.classList.remove("rotate-180");
                });
            });
        });
        
        // Close dropdown when clicking outside
        document.addEventListener("click", (e) => {
            if (!sortButton.contains(e.target) && !sortContainer.contains(e.target)) {
                sortContainer.classList.add("hidden");
                sortArrow.forEach(icon => {
                    icon.classList.remove("rotate-180");
                });
            }
        });



        // Add event listener for filter changes
        document.querySelectorAll(".browse-by-container .option-item").forEach(item => {
            item.addEventListener("click", async() => { 
                console.log("New filters applied:");
                await renderItems(filters, container, viewType, type);
            });
        });
    }
});