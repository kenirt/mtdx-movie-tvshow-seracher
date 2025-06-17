import { detectColorScheme, toggleColorScheme} from "./js/utils/colorScheme.js";
import { renderItemsQuery} from "./js/render/renderItems.js";

async function renderItems(query, container, type) {
    try {
      if (query.length === 0) {
        return false; // No query to render
      }
      container.classList.remove("hidden");
      container.setAttribute("height", "25rem"); // Set a fixed height for the container
      const success = await renderItemsQuery(query, container, 3, 3, type);
      container.removeAttribute("height"); // Remove height attribute after rendering
      if (!success) {
          console.error("Failed to render items for query:", query);
          return false;
      }
      return true; // Successfully rendered items
    } catch (error) {
      console.error("Error rendering items in searchbar results container:", error);
      return false;
    }
}

document.addEventListener("DOMContentLoaded", async() => {
  detectColorScheme();

  toggleColorScheme(document.getElementById("theme-toggle"));

  // Add scroll class to body when scrolled
  window.addEventListener("scroll", () => {
    document.body.classList.toggle("scroll", window.scrollY > 0);
  });

  window.addEventListener("scroll", () => {
    document.body.classList.toggle("scrolled", window.scrollY > 200);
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

  // Setup category dropdown
  const categoryOptions = document.querySelectorAll(".category-item");
  const categorySelected = document.getElementById("category-selected");
  const optionsContainer = document.getElementById("category-options");
  const toggleButton = document.getElementById("category-select-button");
  const arrowIcon = document.querySelectorAll("#category-select-button .arrow-icon");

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
        renderItemsQuery(currentQuery, searchContainer, 3, 3, value); // use updated category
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
  
  // Setup search form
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
      window.location.href = category ? `/find.html?t=${encodeURIComponent(category)}&q=${encodedQuery}` : `/find.html?q=${encodedQuery}`;
    }
  });

  form.addEventListener("keypress", function(e) {
    if (e.key === "Enter" && searchQuery.value.trim() === "") {
      const category = categorySelected.getAttribute("data-value");
      window.location.href = category ? `/find.html?t=${encodeURIComponent(category)}` : `/find.html`;
    }
  });
      
  // Setup dynamic search results
  const searchQuery = document.getElementById("search");
  const searchContainer = document.getElementById("search-results-container");

  searchQuery.addEventListener("input", async(e) => {
    const query = e.target.value.trim();
    const category = categorySelected.getAttribute("data-value");
    const success = await renderItems(query, searchContainer, category);
    if (!success) {
      searchContainer.classList.add("hidden");
      searchContainer.innerHTML = "";
    }
  });
  document.addEventListener("click", (e) => {
    if (!searchContainer.contains(e.target) && !searchQuery.contains(e.target)) {
      searchContainer.classList.add("hidden");
    } else {
      searchContainer.classList.remove("hidden");
    }
  });
});