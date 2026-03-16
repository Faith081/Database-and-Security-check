const {createBook, getBook, updateBook, deletedBook} = require("../services/services_bookServices")

const addBook = async (req, res) =>{
    try {
        
const {title, genre, price, year} = req.body

const newBook = await createBook({title, genre, price, year, user:req.user.id})

return res.status(201).json(newBook)

    } catch (error) {
        res.status(404).json({message:error.message})
    }

}


const bookList = async (req, res) =>{
    try {
    
        const filter = {}

        if(req.query.genre){
             filter.author = req.query.author
        }

        if(req.query.title){
            filter.title = req.query.title
        }

        if(req.query.price){
            filter.price = req.query.price
        }

        if(req.query.year){
           filter.year = req.query.year 
        }


        const book = await getBook(filter)



        res.status(200).json({ success: true, data: book })


    } catch (error) {
        return res.status(404).json({message: error.message})
    }
}


const editedBook = async (req, res) =>{
 try {
    
const updateBook = (
    req.params.id,
    req.user.id,
    req.body
)

return res.status(200).json({
    success:true,
    message: " Book updated sucessfully",
    data: updateBook
})


 } catch (error) {
    return res.status(400).json({message: error.message})
 }

}



const deleteBookById = async (req, res) =>{
try {
    
const result = await deletedBook(
    req.params.id,
    req.user
)


res.status(200).json({
    sucesss:true,
    message:"book deleted sucessfully",
    data: result
})



} catch (error) {
   res.status(400).json({sucess:false,
    message: error.message
   })
}
}

module.exports = {addBook, bookList, editedBook, deleteBookById}