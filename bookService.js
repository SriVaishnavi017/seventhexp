export async function fetchBooks() {
  try {
    const response = await fetch('../books.json');
    if (!response.ok) throw new Error('Failed to fetch books.');
    return await response.json();
  } catch (err) {
    console.error('Error fetching books:', err);
    return [];
  }
}
