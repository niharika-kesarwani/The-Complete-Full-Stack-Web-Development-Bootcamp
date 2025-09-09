document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const dropdownList = document.getElementById("dropdownList");

  searchInput.addEventListener("input", () => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(async () => {
        const searchTerm = searchInput.value.trim();
        try {
          try {
            const response = await fetch(
              `https://openlibrary.org/search.json?q=${searchTerm}&limit=10`
            );
            if (!response.ok) {
              throw new Error(`HTTP error! Status: ${response.status}`);
            }
            const data = await response.json();
            return {
              bookTitle: data.docs.map((book) => book.title),
              bookAuthor: data.docs.map((book) =>
                book.author_name ? book.author_name[0] : "Unknown"
              ),
              coverId: data.docs.map((book) => book.cover_id),
            };
          } catch (error) {
            console.error(error);
          }
        } catch (error) {
          console.error(error);
        }
      }, 300);
    };
  });

  document.addEventListener("click", () => {});
});
