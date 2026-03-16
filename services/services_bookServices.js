const {Book} = require("../model/model_bookModel")



const createBook = async ({title, genre, price, year, user, available = true }) =>{
return await Book.create({
    title,
    year,
    genre,
    price,
    user,
    available : true
})

 
}




const getBook = async (filter = {}) =>{
return await Book.find(filter)
}



const updateBook = async (bookId, userId, updatedData) =>{

const updated = await Book.findByIdAndUpdate(bookId, updateBook, {new:true})

return updated
}


const deletedBook =  async (bookId, userId) =>{

const deleteBook = await Book.findByIdAndDelete(bookId)

return deleteBook

}





module.exports = {createBook, getBook, updateBook, deletedBook}