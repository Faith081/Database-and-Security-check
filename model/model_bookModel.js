const mongoose = require("mongoose")
const { User } = require("./user_model")


const bookSchema = new mongoose.Schema({
    title : {type: String, required : true},
    year: Number,
    genre : String,
    price : Number,
    available :{ type: Boolean, default: true},
    user : {type: mongoose.Schema.Types.ObjectId, 
        ref : User,
        required:true
    }
})




const Book = mongoose.model("Book", bookSchema)

module.exports = {Book}

