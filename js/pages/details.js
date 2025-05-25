const id = new URLSearchParams(window.location.search).get('id');
const container = document.querySelector('main');

const renderDetails = async () => {
    const res = await fetch('http://localhost:3000/movies/' + id);
    const movie = await res.json();

    const genresHTML = Array.isArray(movie.genre)
        ? movie.genre.map(genre => `<button class="genre-btn">${genre}</button>`).join('')
        : `<button class="genre-btn">${movie.genre}</button>`;

    const galleryLimit = 3;
    const galleryHTML = movie.gallery
        .map((url, index) => 
            `<div class="grid-image" style="${index >= galleryLimit ? 'display: none' : ''}"><img src="${url}" /></div>`
        ).join('');

    const showMoreBtn = movie.gallery.length > galleryLimit
        ? `<button id="show-more-gallery">Pokaż więcej</button>`
        : '';

    const template = `
        <section class="movie-page">
            <div id="details-pos">
                <img src="${movie.poster}" alt="${movie.title}">
                <h1>${movie.title}</h1>
                <button>Watch trailer</button>
                <h2 class="details-header">Ocena</h2>
                <div class="details-con">
                    <p class="tak">${movie.raiting}/5</p>
                </div>
            </div>
            <div id="details-r">
                <div id="details-about">
                    <h1 id="details-title">${movie.title}</h1>
                    <h2 class="details-header">Overview</h2>
                    <div class="details-con">
                        <p>${movie.description}</p>
                    </div>
                    
                </div>
                <div id="details-genres">
                    <h2 class="details-header">Genres</h2>
                    ${genresHTML}
                </div>
                <div id="details-star-raiting">
                    <h2 class="details-header">Ocena</h2>
                    <div class="details-con">
                    <input type="radio" name="stars" id="1star"><label for="1star"></label>
                    <input type="radio" name="stars" id="2star"><label for="2star"></label>
                    <input type="radio" name="stars" id="3star"><label for="3star"></label>
                    <input type="radio" name="stars" id="4star"><label for="4star"></label>
                    <input type="radio" name="stars" id="5star"><label for="5star"></label>
                    </div>
                </div>
                <div id="galdiv">
                    <h1 id="gal-txt"  class="details-header">Galeria</h1>
                    <div id="details-gallery">
                        ${galleryHTML}
                    </div>
                    ${showMoreBtn}
                </div>
                <div id="details-review">
                    <form>
                        <label for="title" class="details-header">First name:</label><br>
                        <input type="text" id="title-c" name="title" placeholder="Title:"><br>
                        <label for="lname" class="details-header">Last name:</label><br>
                        <textarea id="comment-c" name="comment" placeholder="Comment:"></textarea>
                        <input type="submit" value="Submit" id="com-sub">
                    </form> 
                </div>
            </div>
        </section>
    `;

    container.innerHTML = template;

    const showMoreButton = document.getElementById('show-more-gallery');
    if (showMoreButton) {
        showMoreButton.addEventListener('click', () => {

        });
    }
};

window.addEventListener('DOMContentLoaded', () => renderDetails());
