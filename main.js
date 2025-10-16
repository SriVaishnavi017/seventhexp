import { fetchBooks } from './bookService.js';
import { renderBooks } from './ui.js';

document.addEventListener('DOMContentLoaded', async () => {
  const books = await fetchBooks();
  renderBooks(books);
});

// Event delegation for "Add to Cart"
document.getElementById('bookList').addEventListener('click', (e) => {
  if (e.target.tagName === 'BUTTON') {
    const bookId = e.target.getAttribute('data-id');
    alert(`📦 Book ID ${bookId} added to cart!`);
  }
});
