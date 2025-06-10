import { renderGallery } from '../render/renderGallery.js';
import { renderReviews } from '../render/renderReviews.js';


function showTrailerModal(url) {
    const modal = document.createElement('div');
    modal.className = 'trailer-modal';

    const content = document.createElement('div');
    content.className = 'trailer-modal-content';

    const closeBtn = document.createElement('button');
    closeBtn.className = 'close';
    closeBtn.innerText = '✕';
    closeBtn.onclick = () => {
        modal.remove();
        history.replaceState(null, null, " ");
    };

    const iframe = document.createElement('iframe');
    iframe.src = url;
    iframe.allow = 'autoplay; encrypted-media';
    iframe.allowFullscreen = true;

    modal.appendChild(closeBtn);
    content.appendChild(iframe);
    modal.appendChild(content);
    document.body.appendChild(modal);
}

async function fetchItem(id) {
    let itemType;
    try {
        const res = await (() => {
            if (id.startsWith('mv-')) {
                itemType = 'Movie';
                return fetch(`http://localhost:3000/movies/${id}`);
            } else {
                itemType = 'TV Series';
                return fetch(`http://localhost:3000/tvshows/${id}`);
            }
        })();
        if (!res.ok) {
            throw new Error('Failed to fetch item');
        }
        const item = await res.json();
        return {
            ...item,
            itemType: itemType
        };
    } catch (error) {
        console.error('Error fetching item:', error);
        return null;
    }
}

async function fetchReviews(itemId) {
    try {
        const res = await fetch(`http://localhost:3000/reviews?itemId=${itemId}`);
        if (!res.ok) {
            throw new Error('Failed to fetch reviews');
        }
        const reviews = await res.json();
        return reviews;
    } catch (error) {
        console.error('Error fetching reviews:', error);
        return [];
    }
}

const renderDetails = (container, item, id) => {
    const template = `
        <section class="details">
            <div class="details-top">
                <div class="details-poster">
                    <img src="${item.poster}" alt="${item.title}">
                </div>
                <div class="details-info">
                    <div class="details-info-header">
                        <div class="details-title">
                            <h1>${item.title} <span>(${item.year})</span></h1>
                            <span class="details-subtitle"><p>${item.itemType}</p><p>${item.runtime}</p><p>${item.certification}</p></span>
                        </div>
                        <label class="details-rating-container">
                            <svg class="icon" width="24" height="24" version="1.0" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 64 64" enable-background="new 0 0 64 64" xml:space="preserve" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill="#231F20" d="M62.799,23.737c-0.47-1.399-1.681-2.419-3.139-2.642l-16.969-2.593L35.069,2.265 C34.419,0.881,33.03,0,31.504,0c-1.527,0-2.915,0.881-3.565,2.265l-7.623,16.238L3.347,21.096c-1.458,0.223-2.669,1.242-3.138,2.642 c-0.469,1.4-0.115,2.942,0.916,4l12.392,12.707l-2.935,17.977c-0.242,1.488,0.389,2.984,1.62,3.854 c1.23,0.87,2.854,0.958,4.177,0.228l15.126-8.365l15.126,8.365c0.597,0.33,1.254,0.492,1.908,0.492c0.796,0,1.592-0.242,2.269-0.720 c1.231-0.869,1.861-2.365,1.619-3.854l-2.935-17.977l12.393-12.707C62.914,26.68,63.268,25.138,62.799,23.737z"></path></g></svg>
                            <span>${item.rating}</span>
                        </label>
                    </div>
                    <div class="details-overview">
                        <h2>Overview</h2>
                        <p>${item.description}</p>
                    </div>
                    <div class="details-crew">
                        <div class="details-crew-container">
                            <p><b>Director</b></p>
                            <p>${item.director}</p>
                        </div>
                        <div class="details-crew-container details-fill">
                            <p><b>Written by</b></p>
                            <div id="details-writers-list"></div>
                        </div>
                    </div>
                    <div class="details-crew details-crew-container details-fill">
                        <p><b>Starring</b></p>
                        <div id="details-stars-list"></div>
                    </div>
                    <div class="details-info-bottom">
                        <div class="details-genre-container">
                            <p><b>Genre</b></p>
                            <div id="details-genres"></div>
                        </div>
                        <div class="details-buttons-container">
                            <a href="#gallery" id="gallery-button" class="details-button">
                                <svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill-rule="evenodd" clip-rule="evenodd" d="M23 4C23 2.34315 21.6569 1 20 1H4C2.34315 1 1 2.34315 1 4V20C1 21.6569 2.34315 23 4 23H20C21.6569 23 23 21.6569 23 20V4ZM21 4C21 3.44772 20.5523 3 20 3H4C3.44772 3 3 3.44772 3 4V20C3 20.5523 3.44772 21 4 21H20C20.5523 21 21 20.5523 21 20V4Z" fill="#0F0F0F"></path> <path d="M4.80665 17.5211L9.1221 9.60947C9.50112 8.91461 10.4989 8.91461 10.8779 9.60947L14.0465 15.4186L15.1318 13.5194C15.5157 12.8476 16.4843 12.8476 16.8682 13.5194L19.1451 17.5039C19.526 18.1705 19.0446 19 18.2768 19H5.68454C4.92548 19 4.44317 18.1875 4.80665 17.5211Z" fill="#0F0F0F"></path> <path d="M18 8C18 9.10457 17.1046 10 16 10C14.8954 10 14 9.10457 14 8C14 6.89543 14.8954 6 16 6C17.1046 6 18 6.89543 18 8Z" fill="#0F0F0F"></path> </g></svg>
                                <span>Show gallery</span>                       
                            </a>
                            <a href="#trailer" id="trailer-button" class="details-button" data-trailer="${item.trailer}">
                                <svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> 
                                    <path d="M21 12L3 22V2L21 12Z" fill="currentColor"/>
                                    <path d="M9 16.2L15.6 12L9 7.8V16.2Z" fill="currentColor"/>
                                </svg>
                                <span>Watch Trailer</span>                       
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <div class="details-middle">
                <div class="details-gallery">
                    <div id="details-gallery-grid"></div>
                </div>
            </div>
            <div class="details-bottom">
                <button class="show-popup">Add a review</button>
                <div class="make-review-container">
                    <div class="make-review-box">
                        <div class="review-left">
                            <div class="review-poster">
                                <img src="${item.poster}" alt="${item.title}">
                            </div>
                            <div id="details-star-rating">
                                <h2 class="details-header">Rating</h2>
                                <div class="details-con">
                                    <input type="radio" name="stars" id="1star" value="5"><label for="1star"></label>
                                    <input type="radio" name="stars" id="2star" value="4"><label for="2star"></label>
                                    <input type="radio" name="stars" id="3star" value="3"><label for="3star"></label>
                                    <input type="radio" name="stars" id="4star" value="2"><label for="4star"></label>
                                    <input type="radio" name="stars" id="5star" value="1"><label for="5star"></label>
                                </div>
                            </div>
                        </div>
                        <div class="review-right">
                            <h1>${item.title} <span>(${item.year})</span></h1>
                            <form id="review-form">
                                <input type="text" id="user-name" name="user" placeholder="User name:"><br>
                                <textarea id="review-c" name="review" placeholder="Review:"></textarea><br>
                                <input type="submit" value="Submit" id="com-sub">
                            </form>
                            <button type="button" class="close-btn">Close</button>
                        </div>
                    </div>
                </div>
                <div id="reviews-container"></div>
            </div>
            <div id="reviews-section">
                <h2 class="details-header">User Reviews</h2>
                <div id="reviews-list"></div>
            </div>
        </section>
    `;

    container.innerHTML = template;

    item.writers.forEach(writer => {
        const writerElement = document.createElement('p');
        writerElement.textContent = writer;
        document.getElementById('details-writers-list').appendChild(writerElement);
    });

    item.stars.forEach(star => {
        const starElement = document.createElement('p');
        starElement.textContent = star;
        document.getElementById('details-stars-list').appendChild(starElement);
    });

    item.genre.forEach(genre => {
        const genreButton = document.createElement('a');
        genreButton.className = 'general-button';
        genreButton.textContent = genre;
        genreButton.href = `find.html?t=${encodeURIComponent(item.itemType === "Movie" ? "mv" : "tv")}&g=${encodeURIComponent(genre)}`;
        document.getElementById('details-genres').appendChild(genreButton);
    });
};

window.addEventListener('DOMContentLoaded', async () => {
    const id = new URLSearchParams(window.location.search).get('id');
    const container = document.getElementById('details-container');
    const item = await fetchItem(id);
    const galleryHTML = item.gallery.map((url, index) => ({ url, index }));
    if (!item) {
        container.innerHTML = '<p>Item not found.</p>';
        return;
    }
    const reviews = await fetchReviews(id);
    renderDetails(container, item, id);
    renderGallery(galleryHTML, {
        previewContainerSelector: '#details-gallery-grid',
        openButtonSelector: '#gallery-button'
    });
    const reviewsContainer = document.getElementById('reviews-container');
    renderReviews(reviews, reviewsContainer, id);

    const showPopupBtn = document.querySelector('.show-popup');
    const popupContainer = document.querySelector('.make-review-container');
    const closePopupBtn = document.querySelector('.close-btn');
    const form = document.querySelector('#review-form');

    showPopupBtn.addEventListener('click', () => {
        popupContainer.classList.add('active');
    });

    closePopupBtn.addEventListener('click', () => {
        popupContainer.classList.remove('active');
        form.reset(); 
    });

    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const doc = {
            itemId: id,
            author: form.user.value.trim(),
            text: form.review.value.trim(), 
            date: new Date().toISOString().split('T')[0],
            rating: parseInt(document.querySelector('input[name="stars"]:checked')?.value) || null
        };

        if (!doc.author || !doc.text) {
            alert('Please fill in both fields.');
            return;
        }

        try {
            const response = await fetch('http://localhost:3000/reviews', {
                method: 'POST',
                body: JSON.stringify(doc),
                headers: { 'Content-Type': 'application/json' }
            });

            if (!response.ok) {
                throw new Error('Failed to submit review');
            }

            alert('Review submitted!');
            form.reset();
            popupContainer.classList.remove('active'); 
            const updatedReviews = await fetchReviews(id); 
            renderReviews(updatedReviews, reviewsContainer, id);
        } catch (err) {
            console.error('Error submitting review:', err);
            alert('Something went wrong. Try again later.');
        }
    });

    window.addEventListener('hashchange', () => {
        if (location.hash === "#trailer") {
            showTrailerModal(item.trailer);
        }
    });
});