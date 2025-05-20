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