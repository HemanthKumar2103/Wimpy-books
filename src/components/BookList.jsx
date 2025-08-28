import React from 'react';
import BookCard from './BookCard';
import { TransitionGroup, CSSTransition } from 'react-transition-group';
import '../App.css';

export default function BookList({ books }) {
  if (books.length === 0) {
    return <p style={{ textAlign: 'center', marginTop: '2rem' }}>No books found.</p>;
  }

  return (
    <TransitionGroup className="book-grid">
      {books.map((book) => (
        <CSSTransition key={book.id} timeout={300} classNames="fade-scale">
          <BookCard book={book} />
        </CSSTransition>
      ))}
    </TransitionGroup>
  );
}
