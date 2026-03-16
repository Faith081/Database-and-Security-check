const express = require("express")
const userRouter = express.Router()
const {register, logIn} = require("../controller/user_controller")





userRouter.post("/register", register)
userRouter.post("/login", logIn)


module.exports = {userRouter}