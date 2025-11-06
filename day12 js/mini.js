 const library = [
      { bookId: 1, title: "The Alchemist", author: "Paulo Coelho", genre: "Fiction", isAvailable: true, borrower: null },
      { bookId: 2, title: "Atomic Habits", author: "James Clear", genre: "Self-Help", isAvailable: false, borrower: "Riya" },
      { bookId: 3, title: "1984", author: "George Orwell", genre: "Dystopian", isAvailable: true, borrower: null }
    ];

    const output = document.getElementById("output");

    function searchBooks() {
      const keyword = document.getElementById("searchInput").value.trim().toLowerCase();
      const results = library.filter(b =>
        b.title.toLowerCase().includes(keyword) ||
        b.author.toLowerCase().includes(keyword) ||
        b.genre.toLowerCase().includes(keyword)
      );
      output.textContent = results.length ? JSON.stringify(results, null, 2) : "No books found.";
    }

    function issueBook() {
      const id = parseInt(document.getElementById("issueId").value);
      const borrower = document.getElementById("borrowerName").value.trim();
      const book = library.find(b => b.bookId === id);

      if (book && book.isAvailable) {
        book.isAvailable = false;
        book.borrower = borrower;
        output.textContent = `${book.title} has been issued to ${borrower}.`;
      } else {
        output.textContent = "Book not available or not found.";
      }
    }

    function returnBook() {
      const id = parseInt(document.getElementById("returnId").value);
      const book = library.find(b => b.bookId === id);

      if (book && !book.isAvailable) {
        book.isAvailable = true;
        book.borrower = null;
        output.textContent = `${book.title} has been returned.`;
      } else {
        output.textContent = "Book not found or already available.";
      }
    }

    function listAvailableBooks() {
      const available = library.filter(b => b.isAvailable);
      output.textContent = available.length ? JSON.stringify(available, null, 2) : "No books available.";
    }