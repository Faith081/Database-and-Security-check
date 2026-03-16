const {app} = require("./app")
const {config} = require("./configs/config")


const PORT = 4003
const startServer = async () =>{
try {
    
await config()


app.listen(PORT, ()=>{
    console.log(`server is running ${PORT}`)
})

} catch (error) {
    console.log(error.message)
}

}


startServer()

