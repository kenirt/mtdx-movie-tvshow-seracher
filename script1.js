function myFunction() {
    let x = document.getElementById("nav1");
    let searchbar = document.getElementById("search");

    if (x.className === "nav1") {
        x.className = "nav2";
        console.log("tak");
        searchbar.style.display = "block";
    } else {
        x.className = "nav1";
        searchbar.style.display = "none";
    }
}

document.getElementById('search').addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    const query = this.value.trim();
    if (query !== '') {
      window.location.href = `search.html?query=${encodeURIComponent(query)}`;
    }
  }
});