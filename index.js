"use strict";
class Book {
    constructor(Title, Author) {
        this.title = Title;
        this.author = Author;
    }
    bookDetails() {
        console.log(`The book title is ${this.title} and author is ${this.author} `);
    }
}
class EBook extends Book {
    constructor(File_Sie, title, author) {
        super(title, author);
        this.fileSize = File_Sie;
    }
    bookDetails() {
        console.log(`The book title is ${this.title} and author is ${this.author} and file size is ${this.fileSize} `);
    }
}
const Book1 = new Book("Jannat kay patty", "Nimra Ahmed");
const Book2 = new Book("Pereekamil", " umera ahmed");
const Book3 = new Book("Namal", "Nimrah");
console.log(Book1);
// console.log(Book2);
// Book1.bookDetails()
Book2.bookDetails();
// Book3.bookDetails()
const Ebook1 = new EBook(100, "rish dad poor dad", "abcd");
console.log(Ebook1);
Ebook1.bookDetails();
