
const mongoose = require("mongoose")



const config = async () =>{ 
    try {
       
      await mongoose.connect("mongodb+srv://Faith:Faith123@cluster0.2n6pt2u.mongodb.net/booksdb?retryWrites=true&w=majority")  
      console.log("Database is connected successfully")

    } catch (error) {
        console.log(error.message)
    }
}

module.exports = {config}
















// require("dotenv").config()

// const mongoose = require("mongoose")

// const config = async () => {
//   try {

//     await mongoose.connect(process.env.MONGO_URI)

//     console.log("Database is connected successfully")

//   } catch (error) {
//     console.log(error.message)
//   }
// }

// module.exports = { config }