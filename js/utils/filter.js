export function filterAndSortByTitle(items, query) {
    if (!query) return items;
    const key = query.toLowerCase().trim();

    return items
        .filter(item => item.title.toLowerCase().includes(key))
        .sort((a, b) => {
            const isGoodMatchA = a.title.toLowerCase().startsWith(key);
            const isGoodMatchB = b.title.toLowerCase().startsWith(key);
            if (isGoodMatchA ^ isGoodMatchB) return isGoodMatchA ? -1 : 1;
            return a.title.localeCompare(b.title);
        });
}