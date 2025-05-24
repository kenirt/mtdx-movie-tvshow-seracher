const id = new URLSearchParams(window.location.search).get('id');

const renderDetails = async() =>
{
    const res = fetch('http://localhost:3000/movies/' + id);
}

window.addEventListener('DOMContentLoader', ()=> renderDetails)