// Sample book data
const books = [
    {
        id: 1,
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        price: 12.99,
        image: "https://picsum.photos/300/400?random=1",
        description: "A gripping tale of racial injustice and childhood innocence in the American South."
    },
    {
        id: 2,
        title: "1984",
        author: "George Orwell",
        price: 13.99,
        image: "https://picsum.photos/300/400?random=2",
        description: "A dystopian social science fiction novel about totalitarian control."
    },
    {
        id: 3,
        title: "Pride and Prejudice",
        author: "Jane Austen",
        price: 10.99,
        image: "https://picsum.photos/300/400?random=3",
        description: "A romantic novel that critiques the British landed gentry at the end of the 18th century."
    },
    {
        id: 4,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        price: 11.99,
        image: "https://picsum.photos/300/400?random=4",
        description: "A critique of the American Dream set in the Jazz Age."
    },
    {
        id: 5,
        title: "Harry Potter and the Sorcerer's Stone",
        author: "J.K. Rowling",
        price: 14.99,
        image: "https://picsum.photos/300/400?random=5",
        description: "The magical beginning of a boy wizard's journey."
    },
    {
        id: 6,
        title: "The Catcher in the Rye",
        author: "J.D. Salinger",
        price: 12.49,
        image: "https://picsum.photos/300/400?random=6",
        description: "A controversial novel about teenage rebellion and angst."
    }
];

// Function to create a book card element
function createBookCard(book) {
    const bookCard = document.createElement('div');
    bookCard.className = 'col-md-4 col-lg-3';
    
    bookCard.innerHTML = `
        <div class="card h-100 shadow-sm">
            <img src="${book.image}" class="card-img-top" alt="${book.title}" style="height: 200px; object-fit: cover;" onerror="this.onerror=null;this.src='https://via.placeholder.com/300x400?text=Book+Cover';">
            <div class="card-body d-flex flex-column">
                <h5 class="card-title">${book.title}</h5>
                <p class="card-text"><strong>Author:</strong> ${book.author}</p>
                <p class="card-text flex-grow-1">${book.description}</p>
                <div class="mt-auto">
                    <p class="card-text"><strong>Price:</strong> $${book.price.toFixed(2)}</p>
                    <button class="btn btn-primary w-100 add-to-cart-btn" data-id="${book.id}">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return bookCard;
}

// Function to render all books
function renderBooks() {
    const bookListContainer = document.getElementById('book-list');
    
    // Clear existing content
    bookListContainer.innerHTML = '';
    
    // Loop through books and create cards
    books.forEach(book => {
        const bookCard = createBookCard(book);
        bookListContainer.appendChild(bookCard);
    });
}

// Function to initialize the page
function init() {
    renderBooks();
    
    // Add event listeners for add to cart buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart-btn')) {
            const bookId = e.target.getAttribute('data-id');
            addToCart(bookId);
        }
    });
}

// Function to handle adding books to cart
function addToCart(bookId) {
    const book = books.find(b => b.id == bookId);
    if (book) {
        alert(`Added "${book.title}" by ${book.author} to your cart!`);
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', init);