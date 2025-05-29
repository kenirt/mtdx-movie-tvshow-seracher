/**
 * @param {string} inputSelector - The CSS selector for the search input.
 * @param {(query: string) => void} renderFn - Function to call on search.
 */

export function setupSearch(inputSelector, renderFn) {
    const input = document.querySelector(inputSelector);
    if (!input) {
        console.warn(`Search input not found: ${inputSelector}`);
        return;
    }

    input.addEventListener("keypress", (e) => {
        const query = e.target.value.trim();
        if (e.key === "Enter" && query) {
            e.preventDefault();
            renderFn(query);
        }
    });

    renderFn(input.value || "");
}

