import React, { useEffect, useState, useMemo } from 'react';
import BookList from './components/BookList';

export default function App() {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('title');
  const [darkMode, setDarkMode] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/wimpyBooks.json')
      .then((res) => res.json())
      .then(setBooks)
      .catch(() => setError('Error loading books'));
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [darkMode]);

  const filteredSortedBooks = useMemo(() => {
    const filtered = books.filter((book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return filtered.sort((a, b) => {
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      } else if (sortBy === 'year') {
        return a.year - b.year;
      }
      return 0;
    });
  }, [books, searchTerm, sortBy]);

  return (
    <div className="container">
      <h1>📘 Wimpy Kid Book Finder</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Search books..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="title">Sort by Title</option>
          <option value="year">Sort by Year</option>
        </select>

        <button
          onClick={() => setDarkMode((prev) => !prev)}
          className="theme-toggle"
          aria-label="Toggle Dark Mode"
        >
          {darkMode ? '🌞 Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>

      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

      <BookList books={filteredSortedBooks} />
    </div>
  );
}
