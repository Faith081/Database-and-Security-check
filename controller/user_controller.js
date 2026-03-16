const {createUser, logInUser} = require("../services/user_services")



const register = async (req, res) => {
const {username, email, password} = req.body
 const user = await createUser({username, email, password})

 return res.status(201).json({success:true, message:"user created successfully", data: user})

}



const logIn = async (req, res) =>{
    const {email, password} = req.body
    const {token, userData} =  await logInUser(email, password)


    return res.status(200).json({
        success:true,
        message:"user Logged in sucessfully",
        data: token, userData
    })


}

module.exports = {register, logIn}