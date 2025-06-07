import { renderItemsQuery} from "./js/render/renderItems.js";

// helper functions to toggle dark mode
function enableDarkMode() {
	document.body.classList.add('dark-mode');
	localStorage.setItem('theme', 'dark');
}
function disableDarkMode() {
	document.body.classList.remove('dark-mode');
	localStorage.setItem('theme', 'light');
}

// determines a new users dark mode preferences
function detectColorScheme() {
	// default to the light theme
	let theme = 'light';

	// check localStorage for a saved 'theme' variable. if it's there, the user has visited before, so apply the necessary theme choices
	if (localStorage.getItem('theme')) {
		theme = localStorage.getItem('theme');
	}
	// if it's not there, check to see if the user has applied dark mode preferences themselves in the browser
	else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
		theme = 'dark';
	}

	// if there is no preference set, the default of light will be used. apply accordingly
	theme === 'dark' ? enableDarkMode() : disableDarkMode();
}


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

document.addEventListener("DOMContentLoaded", () => {
  detectColorScheme();

  // Toggle dark mode based on user preference
  document.getElementById('theme-toggle').addEventListener('click', () => {
    localStorage.getItem('theme') === 'light' ? enableDarkMode() : disableDarkMode();
  });

  // Add scroll class to body when scrolled
  window.addEventListener("scroll", () => {
    document.body.classList.toggle("scroll", window.scrollY > 0);
  });

  const navOpenButton = document.getElementById("nav-open-button");
  const navCloseButton = document.getElementById("nav-close-button");
  const navBackdrop = document.getElementById("nav-backdrop");
  const navMenu = document.getElementById("nav-menu");

  // Toggle navigation menu
  navOpenButton.addEventListener("click", () => {
    navBackdrop.classList.remove("hidden");
    navMenu.classList.remove("hidden");
    navOpenButton.blur(); // Remove focus from the button
  });

  navCloseButton.addEventListener("click", () => {
    navBackdrop.classList.add("hidden");
    navMenu.classList.add("hidden");
    navOpenButton.blur(); // Remove focus from the button
  });




  const categoryOptions = document.querySelectorAll(".category-item");
  const categorySelected = document.getElementById("category-selected");
  const optionsContainer = document.getElementById("category-options");
  const toggleButton = document.getElementById("category-select-button");
  const arrowIcon = document.querySelectorAll(".arrow-icon");

  // Toggle dropdown
  toggleButton.addEventListener("click", () => {
      optionsContainer.classList.toggle("hidden");
      console.log("Dropdown toggled");
      arrowIcon.forEach(icon => {
        icon.classList.toggle("rotate-180");
      });
      toggleButton.blur(); // Remove focus from the button
  });

  // Handle selection
  categoryOptions.forEach(option => {
    option.addEventListener("click", () => {
      const value = option.getAttribute("data-value");
      const text = option.querySelector("span").textContent;

      categorySelected.textContent = text;
      categorySelected.setAttribute("data-value", value);

      categoryOptions.forEach(opt => opt.classList.remove("selected"));
      option.classList.add("selected");

      optionsContainer.classList.add("hidden"); // Close dropdown after selection
      arrowIcon.forEach(icon => {
        icon.classList.remove("rotate-180");
      });

      // Trigger search again if there's already a query
      const currentQuery = searchQuery.value.trim();
      if (currentQuery.length > 0) {
        searchContainer.classList.remove("hidden");
        renderItemsQuery(currentQuery, searchContainer, 1, 3, value); // use updated category
      }
    });
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", (e) => {
      if (!toggleButton.contains(e.target) && !optionsContainer.contains(e.target)) {
        optionsContainer.classList.add("hidden");
        arrowIcon.forEach(icon => {
          icon.classList.remove("rotate-180");
        });
      }
  });
    
  const form = document.getElementById("nav-search-form");

  form.addEventListener("focusin", () => {
    form.classList.add("search-form-focused");
  });

  form.addEventListener("focusout", () => {
    requestAnimationFrame(() => {
      if (!form.contains(document.activeElement)) {
        form.classList.remove("search-form-focused");
      }
    });
  });

  form.addEventListener("submit", function(e) {
    e.preventDefault();
    console.log("Form submit triggered");
    const query = document.getElementById("search").value.trim();
    const category = categorySelected.getAttribute("data-value");

    if (query) {
      const encodedQuery = encodeURIComponent(query);
      if (category) {
        const encodedCategory = encodeURIComponent(category);
        window.location.href = `/search.html?t=${encodedCategory}&q=${encodedQuery}`;
      } else {
        window.location.href = `/search.html?q=${encodedQuery}`;
      }
    }
  });

  const searchQuery = document.getElementById("search");
  const searchContainer = document.getElementById("search-results-container");

  searchQuery.addEventListener("input", (e) => {
    const query = e.target.value.trim();
    const category = categorySelected.getAttribute("data-value");
    if (query.length > 0) {
      searchContainer.classList.remove("hidden");
      renderItemsQuery(query, searchContainer, 1, 3, category);
    } else {
      searchContainer.innerHTML = ""; // Clear results if query is too short
    }
  });
  document.addEventListener("click", (e) => {
    if (!searchContainer.contains(e.target) && !searchQuery.contains(e.target)) {
      searchContainer.classList.add("hidden");
      //searchContainer.innerHTML = ""; // Clear results when clicking outside
    } else {
      searchContainer.classList.remove("hidden");
    }
  });
});