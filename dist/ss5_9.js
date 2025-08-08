"use strict";
(() => {
    class Book {
        constructor(id, title, author) {
            this.id = id;
            this.title = title;
            this.author = author;
        }
        getTitle() {
            return this.title;
        }
        getAuthor() {
            return this.author;
        }
        setTitle(title) {
            this.title = title;
        }
        setAuthor(author) {
            this.author = author;
        }
    }
    class Library {
        constructor() {
            this.books = [];
        }
        addBook(book) {
            this.books.push(book);
        }
        show() {
            if (this.books.length == 0)
                console.log("Thư viện chưa có sách");
            else {
                console.log("Danh sách có trong thư viện:");
                this.books.forEach((book, index) => console.log(`${index + 1}. ${book.getTitle()} | ${book.getAuthor()}`));
            }
        }
        deleteBook(id) {
            const length = this.books.length;
            this.books = this.books.filter(book => book.id != id);
            if (this.books.length < length)
                console.log(`Đã xoá sách id ${id}`);
            else
                console.log(`Không tìm thấy sách id ${id}`);
        }
        editID(id, title, author) {
            const foundBook = this.books.find(book => book.id == id);
            if (foundBook) {
                foundBook.setTitle(title);
                foundBook.setAuthor(author);
                console.log(`Đã sửa thông tin sách id ${id}`);
            }
            else
                console.log(`Không tìm thấy sách id ${id}`);
        }
    }
    const library = new Library();
    library.addBook(new Book("1", "Dế mèn phiêu lưu kí", "Tô Hoài"));
    library.addBook(new Book("2", "Harry Porter", "JK Rolling"));
    library.addBook(new Book("3", "Không gia đình", "HectomaLo"));
    library.addBook(new Book("4", "Revive", "e-Hydr8"));
    library.addBook(new Book("5", "Lão Hạc", "Nam Cao"));
    library.show();
    library.deleteBook("4");
    library.editID("5", "ReactJS", "Atom");
    library.show();
})();
