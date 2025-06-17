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

export function filterByGenre(items, genreSet) {
    if (!genreSet || genreSet.size === 0) return items;


    let checker = (arr, target) => target.every(v => arr.includes(v));

    return items.filter(item =>
        item.genre && item.genre.length > 0 &&
        checker(item.genre.map(g => g.toLowerCase()), Array.from(genreSet).map(g => g.toLowerCase()))
    );
}

export function filterByYear(items, year) {
    if (!year || year === "") return items;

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
    if (year === "1960s") {
        return items.filter(item => item.year >= 1960 && item.year < 1970);
    }
}

export function sortItems(items, sortBy) {
    if (!sortBy || sortBy === "") {
        return items.sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortBy === "title-desc") {
        return items.sort((a, b) => b.title.localeCompare(a.title));
    }
    if (sortBy === "year-asc") {
        return items.sort((a, b) => a.year - b.year);
    }
    if (sortBy === "year-desc") {
        return items.sort((a, b) => b.year - a.year);
    }
    if (sortBy === "rating-asc") {
        return items.sort((a, b) => a.rating - b.rating);
    }
    if (sortBy === "rating-desc") {
        return items.sort((a, b) => b.rating - a.rating);
    }
}