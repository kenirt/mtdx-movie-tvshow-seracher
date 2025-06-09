function renderStars(rating) {
    const fullStars = '★'.repeat(rating || 0);
    const emptyStars = '☆'.repeat(5 - (rating || 0));
    return `<div class="review-stars">${fullStars}${emptyStars}</div>`;
}

export function renderReviews(reviews, container, itemId) {
    container.innerHTML = '';

    const filtered = reviews.filter(r => r.itemId === itemId); 
    if (filtered.length === 0) {
        container.innerHTML = '<p>No reviews yet.</p>';
        return;
    }

    const previewSection = document.createElement('div');
    previewSection.className = 'reviews-preview';

    const topThree = filtered.slice(0, 3);
    topThree.forEach(r => {
        const card = document.createElement('div');
        card.className = 'review-card';
        card.innerHTML = `
            <div class="review-header">
                <div class="review-author">${r.author}</div>
                ${renderStars(r.rating)}
            </div>
            <div class="review-date">${r.date}</div>
            <div class="review-text">${r.text}</div>
 sequester
        `;
        previewSection.appendChild(card);
    });

    if (filtered.length > 3) {
        const seeAllBtn = document.createElement('button');
        seeAllBtn.id = 'see-all-reviews-btn';
        seeAllBtn.className = 'btn see-all-reviews';
        seeAllBtn.textContent = 'See all reviews';
        seeAllBtn.onclick = () => showAllReviewsModal(filtered);
        previewSection.appendChild(seeAllBtn);
    }

    container.appendChild(previewSection);
}

function showAllReviewsModal(reviews) {
    const modal = document.createElement('div');
    modal.className = 'reviews-modal';

    const modalContent = document.createElement('div');
    modalContent.className = 'reviews-modal-content';

    const closeBtn = document.createElement('button');
    closeBtn.className = 'reviews-close';
    closeBtn.textContent = '✕';
    closeBtn.onclick = () => modal.remove();
    modalContent.appendChild(closeBtn);

    reviews.forEach(r => {
        const card = document.createElement('div');
        card.className = 'review-card';
        card.innerHTML = `
            <div class="review-author">${r.author}</div>
            <div class="review-date">${r.date}</div>
            ${renderStars(r.rating)}
            <div class="review-text">${r.text}</div>
        `;
        modalContent.appendChild(card);
    });

    modal.appendChild(modalContent);
    document.body.appendChild(modal);
}