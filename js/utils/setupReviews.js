function renderStars(rating) {
    const fullStars = '★'.repeat(rating || 0);
    const emptyStars = '☆'.repeat(5 - (rating || 0));
    return `<div class="review-stars">${fullStars}${emptyStars}</div>`;
}

export function renderReviews(reviews, container, itemId) {
    container.innerHTML = '';

    const filtered = reviews
        .filter(r => r.itemId === itemId)
        .sort((a, b) => b.id - a.id);

    if (filtered.length === 0) {
        container.innerHTML = '<p>No reviews yet.</p>';
        return;
    }

    const previewSection = document.createElement('div');
    previewSection.className = 'reviews-preview';
    container.appendChild(previewSection);

    let visibleReviews = 3; 

    function renderVisibleReviews() {
        previewSection.innerHTML = ''; 

        
        const reviewsToShow = filtered.slice(0, visibleReviews);
        reviewsToShow.forEach(r => {
            const card = document.createElement('div');
            card.className = 'review-card';
            card.innerHTML = `
                <div class="review-header">
                    <div class="review-author">${r.author}</div>
                    ${renderStars(r.rating)}
                </div>
                <div class="review-date">${r.date}</div>
                <div class="review-text">${r.text}</div>
            `;
            previewSection.appendChild(card);
        });

        if (filtered.length > visibleReviews) {
            const showMoreBtn = document.createElement('button');
            showMoreBtn.id = 'show-more-reviews-btn';
            showMoreBtn.className = 'btn show-more-reviews';
            showMoreBtn.textContent = 'Show more';
            showMoreBtn.onclick = () => {
                visibleReviews += 3; 
                renderVisibleReviews();
            };
            previewSection.appendChild(showMoreBtn);
        }
    }

    renderVisibleReviews();
}