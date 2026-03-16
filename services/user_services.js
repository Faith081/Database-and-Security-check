const dotenv = require("dotenv")
dotenv.config()

const {User} = require("../model/user_model")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")
const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY



const createUser = async ({username, email, password }) =>{


const hashPassword = await bcrypt.hash(password, 10)

const user = await User.create({username, email, password:hashPassword})

return user
}

const logInUser = async (email, password) =>{
const user = await User.findOne({email:email})
if(!user){
throw new Error("user does not exist")
}


const validate =await bcrypt.compare(password, user.password)

if(!validate){
    throw new Error("wrong password")
}

const payload={
    id: user._id,
    username: user.username,
    email:user.email
}

const token = jwt.sign(payload, JWT_SECRET_KEY)

const UserData= {
    username:user.username,
    email:user.email,
    token
}


return UserData


}

module.exports = {createUser, logInUser}