

// class Book{
//  title : string;
//  author : string;

// static track = 0
//  constructor (Title : string , Author : string){
//     this.title = Title;
//     this.author = Author
//  }
// bookDetails(){
//     console.log(`The book title is ${this.title} and author is ${this.author} `);
    
// }

// }


// class EBook extends Book{
//     fileSize : number

//     constructor(File_Sie : number , title : string , author : string){
//         super(title , author)
//         this.fileSize = File_Sie
//     }
//     bookDetails(): void {
//         console.log(`The book title is ${this.title} and author is ${this.author} and file size is ${this.fileSize} `);
//     }

// }

// const Book1 = new Book("Jannat kay patty" , "Nimra Ahmed")
// const Book2 = new Book("Pereekamil" , " umera ahmed")
// const Book3 = new Book("Namal" , "Nimrah")

// console.log(Book1);
// // console.log(Book2);
// // Book1.bookDetails()
// Book2.bookDetails()
// // Book3.bookDetails()

// const Ebook1 = new EBook(100 , "rish dad poor dad" , "abcd")
// console.log(Ebook1)
// Ebook1.bookDetails()

// class Shape {
//     height : number ;
//     width : number

//     constructor(Height : number , Width : number){
//         this.height = Height
//         this.width = Width
//     }
// }


// class Square extends Shape{
//     area : number

//     constructor(Area : number ,height : number ,  width : number ){
//         super(height , width)
//         this.area = Area
//     }
// }

abstract class Car{
    abstract getEngine() :  string;

    getDetails(){
        return "The engine is "
    }
}

class Gwagon extends Car{
    name : string;
    horsePower : number;
    engine : string

    constructor(Name : string , HoursePower : number , Engine : string){
        super()
        this.name = Name 
        this.horsePower = HoursePower
        this.engine = Engine
    }


}