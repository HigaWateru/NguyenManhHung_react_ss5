(() => {
class Book {
    readonly id: string
    private title: string
    private author: string
    constructor(id: string, title: string, author: string) {
        this.id = id
        this.title = title
        this.author = author
    }
    public getTitle(): string {
        return this.title
    }
    public getAuthor(): string {
        return this.author
    }
    public setTitle(title: string): void {
        this.title = title
    }
    public setAuthor(author: string): void {
        this.author = author
    }
}
class Library {
    private books: Book[] = []
    public addBook(book: Book): void {
        this.books.push(book)
    }
    public show(): void {
        if(this.books.length == 0) console.log("Thư viện chưa có sách")
        else {
            console.log("Danh sách có trong thư viện:")
            this.books.forEach((book, index) => console.log(`${index + 1}. ${book.getTitle()} | ${book.getAuthor()}`))
        }
    }
    public deleteBook(id: string): void {
        const length: number = this.books.length
        this.books = this.books.filter(book => book.id != id)
        if(this.books.length < length) console.log(`Đã xoá sách id ${id}`)
        else console.log(`Không tìm thấy sách id ${id}`)
    }
    public editID(id: string, title: string, author: string): void {
        const foundBook = this.books.find(book => book.id == id)
        if(foundBook) {
            foundBook.setTitle(title)
            foundBook.setAuthor(author)
            console.log(`Đã sửa thông tin sách id ${id}`)
        } else console.log(`Không tìm thấy sách id ${id}`)
    }
}
const library = new Library()
library.addBook(new Book("1", "Dế mèn phiêu lưu kí", "Tô Hoài"))
library.addBook(new Book("2", "Harry Porter", "JK Rolling"))
library.addBook(new Book("3", "Không gia đình", "HectomaLo"))
library.addBook(new Book("4", "Revive", "e-Hydr8"))
library.addBook(new Book("5", "Lão Hạc", "Nam Cao"))
library.show()

library.deleteBook("4")
library.editID("5","ReactJS","Atom")
library.show()
})()