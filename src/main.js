
import { getImagesByQuery } from "./js/pixabay-api";
import { createGallery } from "./js/render-functions";
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

const searchForm = document.querySelector("#search-form");
const gallery = document.querySelector(".gallery");
const loader = document.querySelector(".loader");

searchForm.addEventListener("submit", event => {
  event.preventDefault();

  const searchQuery = event.currentTarget.elements.searchQuery.value.trim();

  if (searchQuery === "") {
    iziToast.warning({
      message: "Please enter a search term!",
      position: "topRight",
    });
    return;
  }

  gallery.innerHTML = "";
  loader.classList.remove("is-hidden");

  getImagesByQuery(searchQuery)
    .then(data => {
      if (data.hits.length === 0) {
        iziToast.error({
          message:
            "Sorry, there are no images matching your search query. Please try again!",
          position: "topRight",
        });
        return;
      }

      createGallery(data.hits);
    })
    .catch(error => {
      iziToast.error({
        message: "Something went wrong. Please try again!",
        position: "topRight",
      });
      console.error(error);
    })
    .finally(() => {
      loader.classList.add("is-hidden");
    });

  searchForm.reset();
});
