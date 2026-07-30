    const express = require('express');
    require("dotenv").config();
    const app = express();
    const db = require("./dbconnection");
    const cors = require("cors");


    app.use(express.json());
    app.use(cors());

        app.post("/books",(req,res)=>{

            const {title,author,genre,available_copies} = req.body;

            if ( !title || !author || !genre || available_copies === undefined ){
                return res.status(400).json({
                    message:"all fields are required"
                })
            }

            if(available_copies < 0) {
                return res.status(400).json({
                message: "Available copies cannot be negative"
            });
            }

            db.query(
                "INSERT INTO books (title,author,genre,available_copies) VALUES (?,?,?,?)" , 
                [title,author,genre,available_copies],
                (err,results)=>{
                    if(err){
                        return res.status(500).json({
                         message: "Database error",
                         error: err.message
                         });
                    }
                    res.json({
                        id:results.insertId,
                        title:title,
                        author:author,
                        genre:genre,
                        available_copies:available_copies

                    });
                }

            );

        });



        app.get("/books",(req,res)=>{
            db.query("SELECT * FROM books",(err,results)=>{
                if(err){
                    return res.status(500).json({
                    message: "Database error",
                    error: err.message
                });

                }
                res.json(results);
            });
        });



        app.delete("/books/:id",(req,res)=>{
            const id = req.params.id;

            db.query(
                "DELETE FROM books WHERE id=?",
                [id],
                (err,results)=>{
                if (err) {
                    return res.status(500).json({
                        message: "Database error",
                        error: err.message
                    });
                }

                if (results.affectedRows === 0) {
                    return res.status(404).json({
                        message: "Book not found"
                    });
                }

                res.json({
                    message: "Book deleted successfully"
                });
                }
            );
        });





       app.put("/books/:id", (req, res) => {

    const id = req.params.id;

    const { title, author, genre, available_copies } = req.body;

  
    if (!title || !author || !genre || available_copies === undefined) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    
    if (available_copies < 0) {
        return res.status(400).json({
            message: "Available copies cannot be negative"
        });
    }

    db.query(
        "UPDATE books SET title=?, author=?, genre=?, available_copies=? WHERE id=?",
        [title, author, genre, available_copies, id],
        (err, results) => {

            if (err) {
                return res.status(500).json({
                    message: "Database error",
                    error: err.message
                });
            }

            if (results.affectedRows === 0) {
                return res.status(404).json({
                    message: "Book not found"
                });
            }

            res.json({
                message: "Book updated successfully"
            });
        }
    );
});


app.get("/books/:id",(req,res)=>{
    const id = req.params.id;

    db.query("SELECT * FROM books WHERE id=?",
        [id],
        (err,results)=>{
            if (err) {
                return res.status(500).json({
                    message: "Database error",
                    error: err.message
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    message: "Book not found"
                });
            }

            res.json(results[0]);
        }
    );
});
       

          app.patch("/books/:id/issue", (req, res) => {

    const id = req.params.id;

    db.query(
        "SELECT available_copies FROM books WHERE id=?",
        [id],
        (err, results) => {

            if (err) {
                return res.status(500).json({
                    message: "Database error",
                    error: err.message
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    message: "Book not found"
                });
            }

            if (results[0].available_copies <= 0) {
                return res.status(400).json({
                    message: "Book is not available"
                });
            }

            db.query(
                "UPDATE books SET available_copies = available_copies - 1 WHERE id=?",
                [id],
                (err, results) => {

                    if (err) {
                        return res.status(500).json({
                            message: "Database error",
                            error: err.message
                        });
                    }

                    res.json({
                        message: "Book issued successfully"
                    });
                }
            );
        }
    );
});
               
             


              app.patch("/books/:id/return", (req, res) => {

    const id = req.params.id;

    db.query(
        "SELECT available_copies FROM books WHERE id=?",
        [id],
        (err, results) => {

            if (err) {
                return res.status(500).json({
                    message: "Database error",
                    error: err.message
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    message: "Book not found"
                });
            }

            db.query(
                "UPDATE books SET available_copies = available_copies + 1 WHERE id=?",
                [id],
                (err, results) => {

                    if (err) {
                        return res.status(500).json({
                            message: "Database error",
                            error: err.message
                        });
                    }

                    res.json({
                        message: "Book returned successfully"
                    });
                }
            );
        }
    );
});








             






    app.listen(process.env.PORT,()=>{
        console.log("server is listening")
    })