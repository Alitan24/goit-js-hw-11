const API_KEY = "59210194-88bffbed7db4a5f54907f1583";

const BASE_URL = "https://pixabay.com/api/";



export function getImagesByQuery(searchQuery) {
  const params = new URLSearchParams({
    key: API_KEY,
    q: searchQuery,
    image_type: "photo",
    orientation: "horizontal",
    safesearch: true,
  });

  return fetch(`${BASE_URL}?${params}`)
    .then(response => {
      if (!response.ok) {
        throw new Error(response.status);
      }

      return response.json();
    });
}
