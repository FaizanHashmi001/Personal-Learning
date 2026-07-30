import './App.css'
import axios from 'axios'
import { useState } from "react";

function App() {
  const [Title, setTitle] = useState("");
const [Author, setAuthor] = useState("");
const [Genre, setGenre] = useState("");
const [Copies, setCopies] = useState("");

const [bookId, setBookId] = useState("");
const [updateId, setUpdateId] = useState("");

const [updateTitle, setUpdateTitle] = useState("");
const [updateAuthor, setUpdateAuthor] = useState("");
const [updateGenre, setUpdateGenre] = useState("");
const [updateCopies, setUpdateCopies] = useState("");

const [book, setBook] = useState(null);
const [books, setBooks] = useState([]);
  





  function addBook(){
    axios.post("http://localhost:3000/books",{
      title:Title,
      author:Author,
      genre:Genre,
      available_copies:Copies
    })

    .then(response=>{
      console.log("Backend response",response.data);
      console.log("Response status:",response.status);
      alert("book added successfully")
    })

    .catch(error => {
        console.log("Error:", error);
    });
  }


  


function updateBook(id) {
    axios.put(`http://localhost:3000/books/${id}`, {
        title: updateTitle,
        author: updateAuthor,
        genre: updateGenre,
        available_copies: updateCopies
    })
    .then(response => {
        console.log(response.data);
        alert("Book updated successfully");
    })
    .catch(error => {
        console.log(error);
    });
}


function getBook() {
    axios.get("http://localhost:3000/books")
        .then(response => {
            setBooks(response.data);
        })
        .catch(error => {
            console.log(error);
        });
}




  function deleteBook(id){

    axios.delete(`http://localhost:3000/books/${id}`)
    .then(response => {
            console.log(response.data);
            alert("Book deleted successfully");
        })
        .catch(error => {
            console.log(error);
        });

  }

  function getBookByID(id) {
    axios.get(`http://localhost:3000/books/${id}`)
        .then(response => {
            setBook(response.data);
        })
        .catch(error => {
            console.log(error);
        });
}



  function issueBook(id){

    axios.patch(`http://localhost:3000/books/${id}/issue`)
     .then(response => {
            console.log(response.data);
            alert("Book issued successfully");
        })
        .catch(error => {
            console.log(error);
        });
    
  }


  function returnBook(id){
    axios.patch(`http://localhost:3000/books/${id}/return`)
    .then(response => {
            console.log(response.data);
            alert("Book returned successfully");
        })
        .catch(error => {
            console.log(error);
        });
  }




return (
    <div className="library-container">

        <h1>Library Management System</h1>

        {/* Add Book */}
        <div className="card">
            <h2>Add New Book</h2>

            <form onSubmit={(e) => {
                e.preventDefault();
                addBook();
            }}>

                <input
                    type="text"
                    placeholder="Title"
                    value={Title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Author"
                    value={Author}
                    onChange={(e) => setAuthor(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Genre"
                    value={Genre}
                    onChange={(e) => setGenre(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Available Copies"
                    min="0"
                    value={Copies}
                    onChange={(e) => setCopies(e.target.value)}
                />

                <button type="submit">Add Book</button>

            </form>
        </div>


        {/* Find Book */}
        <div className="card">
            <h2>Find Book</h2>

            <div className="row">

                <input
                    type="number"
                    placeholder="Enter Book ID"
                    value={bookId}
                    onChange={(e) => setBookId(e.target.value)}
                />

                <button
                    type="button"
                    onClick={() => getBookByID(bookId)}
                >
                    Search
                </button>

                <button
                    type="button"
                    onClick={getBook}
                >
                    Show All Books
                </button>

            </div>
        </div>


        {/* Book Details */}
        <div className="card">
            <h2>Book Details</h2>

            <div className="details">

                <p>
                    <strong>ID:</strong> {book ? book.id : "-"}
                </p>

                <p>
                    <strong>Title:</strong> {book ? book.title : "-"}
                </p>

                <p>
                    <strong>Author:</strong> {book ? book.author : "-"}
                </p>

                <p>
                    <strong>Genre:</strong> {book ? book.genre : "-"}
                </p>

                <p>
                    <strong>Available Copies:</strong>{" "}
                    {book ? book.available_copies : "-"}
                </p>

                <p>
                    <strong>Added Date:</strong>{" "}
                    {book ? book.added_date : "-"}
                </p>

            </div>
        </div>


        {/* Update Book */}
        <div className="card">
            <h2>Update Book</h2>

            <form onSubmit={(e) => {
                e.preventDefault();
                updateBook(updateId);
            }}>

              
         <input
        type="number"
        placeholder="Book ID"
        value={updateId}
        onChange={(e) => setUpdateId(e.target.value)}
    />

     <input
    type="text"
    placeholder="Title"
    value={updateTitle}
    onChange={(e) => setUpdateTitle(e.target.value)}
/>

<input
    type="text"
    placeholder="Author"
    value={updateAuthor}
    onChange={(e) => setUpdateAuthor(e.target.value)}
/>

<input
    type="text"
    placeholder="Genre"
    value={updateGenre}
    onChange={(e) => setUpdateGenre(e.target.value)}
/>

<input
    type="number"
    placeholder="Available Copies"
    min="0"
    value={updateCopies}
    onChange={(e) => setUpdateCopies(e.target.value)}
/>

                <button type="submit">
                    Update Book
                </button>

            </form>
        </div>


        {/* Book Actions */}
        <div className="card">
            <h2>Book Actions</h2>

            <div className="row">

                <input
                    type="number"
                    placeholder="Enter Book ID"
                    value={bookId}
                    onChange={(e) => setBookId(e.target.value)}
                />

                <button
                    type="button"
                    onClick={() => issueBook(bookId)}
                >
                    Issue Book
                </button>

                <button
                    type="button"
                    onClick={() => returnBook(bookId)}
                >
                    Return Book
                </button>

                <button
                    type="button"
                    onClick={() => deleteBook(bookId)}
                >
                    Delete Book
                </button>

            </div>
        </div>


        {/* All Books */}
        <div className="card">
            <h2>All Books</h2>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Genre</th>
                        <th>Available Copies</th>
                        <th>Added Date</th>
                    </tr>
                </thead>

                <tbody>

                    {books.map((book) => (
                        <tr key={book.id}>
                            <td>{book.id}</td>
                            <td>{book.title}</td>
                            <td>{book.author}</td>
                            <td>{book.genre}</td>
                            <td>{book.available_copies}</td>
                            <td>{book.added_date}</td>
                        </tr>
                    ))}

                </tbody>
            </table>

        </div>

    </div>
);
}
export default App
