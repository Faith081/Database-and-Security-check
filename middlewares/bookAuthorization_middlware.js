const {Book} = require("../model/model_bookModel")

const bookAuthori = async (req, res, next) =>{
try {
    
const book = await Book.findById(req.params.id)

if(!book){
    return res.status(404).json({message:"Book not found"})
}

if(book.user.toString() !== req.user.id){
  return res.status(404).json({message:"Authorized User"})  
}

req.book = book

next()
    
} catch (error) {
    res.status(400).json({message:error.message})
}
}


module.exports = {bookAuthori}