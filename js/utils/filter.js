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

export function filterByGenre(items, genre) {
    if (!genre || genre === "all") return items;

    return items.filter(item =>
        Array.isArray(item.genre) &&
        item.genre.some(g => g.toLowerCase() === genre.toLowerCase())
    );
}

export function filterByYear(items, year) {
    if (!year || year === "all") return items;

    if (year === "2020s") {
        return items.filter(item => item.year >= 2020 && item.year < 2030);
    }
    if (year === "2010s") {
        return items.filter(item => item.year >= 2010 && item.year < 2020);
    }
    if (year === "2000s") {
        return items.filter(item => item.year >= 2000 && item.year < 2010);
    }
    if (year === "1990s") {
        return items.filter(item => item.year >= 1990 && item.year < 2000);
    }
    if (year === "1980s") {
        return items.filter(item => item.year >= 1980 && item.year < 1990);
    }
    if (year === "1970s") {
        return items.filter(item => item.year >= 1970 && item.year < 1980);
    }
}

export function sortByRating(items, order) {
    if (order === "asc") {
        return items.sort((a, b) => (a.rating || 0) - (b.rating || 0));
    }
    if (order === "desc") {
        return items.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }
}

export function sortOther(items, order) {
    if (order === "year-asc") {
        return items.sort((a, b) => a.year - b.year);
    }
    if (order === "year-desc") {
        return items.sort((a, b) => b.year - a.year);
    }
    if (order === "title-asc") {
        return items.sort((a, b) => a.title.localeCompare(b.title));
    }
    if (order === "title-desc") {
        return items.sort((a, b) => b.title.localeCompare(a.title));
    }
}