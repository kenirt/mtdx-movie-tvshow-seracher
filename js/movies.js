const container = document.querySelector('.movies');

const renderMovies = async() =>
{
    let uri = "http://localhost:3000/movies"

    const res = await fetch(uri);
    const movies = await res.json();
    
    let template = '';
    movies.forEach(movie => {
        template += 
        `
        <div>
            <h2>${movie.title}</h2>
        </div>
        `
    });
    container.innerHTML = template;
}

window.addEventListener('DOMContentLoaded', () => renderMovies());