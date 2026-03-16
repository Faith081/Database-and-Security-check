const express = require("express")
const bookRouter = express.Router()
const {bookAuthori} = require("../middlewares/bookAuthorization_middlware")
const {addBook, bookList, editedBook, deleteBookById} = require("../controller/controller_bookController")
const {auth} = require("../middlewares/auth_middleware")


bookRouter.get("/books", bookList)


bookRouter.post("/books", auth, addBook)

bookRouter.put("/books/:id", auth, bookAuthori, editedBook)

bookRouter.delete("/books/:id", auth, bookAuthori, deleteBookById)



module.exports = {bookRouter}
