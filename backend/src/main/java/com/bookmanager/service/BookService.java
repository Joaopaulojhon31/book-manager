package com.bookmanager.service;

import com.bookmanager.dto.BookRequest;
import com.bookmanager.dto.BookResponse;
import com.bookmanager.entity.Book;
import com.bookmanager.exception.ResourceNotFoundException;
import com.bookmanager.repository.BookRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

@Service
@RequiredArgsConstructor
public class BookService {

    private final BookRepository bookRepository;

    public Page<BookResponse> list(String title, Pageable pageable) {
        Page<Book> books = StringUtils.hasText(title)
                ? bookRepository.findByTitleContainingIgnoreCase(title, pageable)
                : bookRepository.findAll(pageable);

        return books.map(BookResponse::fromEntity);
    }

    public BookResponse findById(Long id) {
        return BookResponse.fromEntity(getBookOrThrow(id));
    }

    public BookResponse create(BookRequest request) {
        Book book = Book.builder()
                .title(request.getTitle())
                .author(request.getAuthor())
                .year(request.getYear())
                .description(request.getDescription())
                .build();

        return BookResponse.fromEntity(bookRepository.save(book));
    }

    public BookResponse update(Long id, BookRequest request) {
        Book book = getBookOrThrow(id);

        book.setTitle(request.getTitle());
        book.setAuthor(request.getAuthor());
        book.setYear(request.getYear());
        book.setDescription(request.getDescription());

        return BookResponse.fromEntity(bookRepository.save(book));
    }

    public void delete(Long id) {
        Book book = getBookOrThrow(id);
        bookRepository.delete(book);
    }

    private Book getBookOrThrow(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Livro não encontrado com id " + id));
    }
}
