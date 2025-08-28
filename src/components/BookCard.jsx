import React from 'react';

export default function BookCard({ book }) {
  return (
    <div className="book-card" title={book.title}>
      <img src={book.coverUrl} alt={`Cover of ${book.title}`} />
      <div className="book-info">
        <h2 className="book-title">{book.title}</h2>
        <p className="book-author">Author: {book.author}</p>
        <p className="book-year">📅 {book.year}</p>
      </div>
    </div>
  );
}
