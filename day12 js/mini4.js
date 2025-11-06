const library = [
  { 
    bookId: 1, 
    title: "The Alchemist", 
    author: "Paulo Coelho", 
    genre: "Fiction", 
    isAvailable: true, 
    borrower: null 
},

  {
     bookId: 2, 
     title: "Atomic Habits", 
     author: "James Clear", 
     genre: "Self-Help", 
     isAvailable: false,
      borrower: "Riya" 
    },

  { 
    bookId: 3,
    title: "1984", 
    author: "George Orwell", 
    genre: "Dystopian", 
    isAvailable: true, 
    borrower: null }
];

function searchBooks(keyword) {
  const results = library.filter(book =>
    book.title.toLowerCase().includes(keyword.toLowerCase()) ||
    book.author.toLowerCase().includes(keyword.toLowerCase()) ||
    book.genre.toLowerCase().includes(keyword.toLowerCase())
  );

  console.log("Search Results:", results.length ? results : "No books found.");
}

searchBooks("Fiction");

function issueBook(bookId, borrowerName) {
  const book = library.find(b => b.bookId === bookId);
  if (book && book.isAvailable) {
    book.isAvailable = false;
    book.borrower = borrowerName;
    console.log(`${book.title} has been issued to ${borrowerName}.`);
  } else {
    console.log("Book not available or not found.");
  }
}

function returnBook(bookId) {
  const book = library.find(b => b.bookId === bookId);
  if (book && !book.isAvailable) {
    book.isAvailable = true;
    book.borrower = null;
    console.log(`${book.title} has been returned.`);
  } else {
    console.log("Book not found or already available.");
  }
}

issueBook(3, "Arun");
returnBook(2);

function listAvailableBooks() {
  const available = library.filter(book => book.isAvailable);
  console.log("Available Books:", available.length ? available : "No books available.");
}

listAvailableBooks();
