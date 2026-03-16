const express = require("express")
const app = express()


const {userRouter} = require("./routes/user_routes")
const {bookRouter} = require("./routes/routes_bookRoutes")



const {logger} = require("./middlewares/logger")


app.use(express.json())
app.use(logger)


app.use("/api", userRouter)
app.use("/api",  bookRouter)



module.exports = {app}