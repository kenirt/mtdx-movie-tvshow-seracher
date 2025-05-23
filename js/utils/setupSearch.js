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

    input.addEventListener("input", (e) => {
        const query = e.target.value;
        renderFn(query);
    });

    renderFn(input.value || "");
}

