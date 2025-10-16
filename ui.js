export function renderBooks(books) {
  const bookList = document.getElementById('bookList');
  bookList.innerHTML = ''; // Clear existing

  books.forEach(book => {
    const bookDiv = document.createElement('div');
    bookDiv.classList.add('book');
    bookDiv.innerHTML = `
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Price:</strong> $${book.price}</p>
      <p>${book.description}</p>
      <button data-id="${book.id}">Add to Cart</button>
    `;
    bookList.appendChild(bookDiv);
  });
}
