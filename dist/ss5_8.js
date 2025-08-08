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
        searchBook(title) {
            const result = this.books.filter(book => book.getTitle().toLowerCase().includes(title.toLowerCase()));
            if (result.length > 0) {
                console.log("Kết quả tìm kiếm:");
                result.forEach((book, index) => console.log(`${index + 1}. ${book.getTitle()} | ${book.getAuthor()}`));
            }
            else
                console.log(`Không tìm thấy tên ${title}`);
        }
    }
    const library = new Library();
    library.addBook(new Book("1", "Dế mèn phiêu lưu kí", "Tô Hoài"));
    library.addBook(new Book("2", "Harry Porter", "JK Rolling"));
    library.addBook(new Book("3", "Không gia đình", "HectomaLo"));
    library.addBook(new Book("4", "Revive", "e-Hydr8"));
    library.addBook(new Book("5", "Lão Hạc", "Nam Cao"));
    library.show();
    library.searchBook("p");
})();
