const  dotenv = require("dotenv")
dotenv.config()

const jwt = require("jsonwebtoken")
const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY




const auth = (req, res, next) =>{
 
const authorization = req.headers.authorization
if(!authorization){
       return res.status(401).json({ message: "No token provided" })
}

    const token = req.headers.authorization.split(" ")[1]

    
try {
    
const decoded = jwt.verify(token, JWT_SECRET_KEY)

req.user = decoded


next()

} catch (error) {
      return res.status(401).json({ message: "Invalid token" })
  
}



}


module.exports = {auth}