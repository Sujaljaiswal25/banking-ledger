const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
const { sendRegistrationEmail } = require("../services/email.service")

const userRegister = async (req, res) => {

    const { email, name, password } = req.body


    const isUserExist = await userModel.findOne({ email }).select("+password")

    if (isUserExist) {
        return res.status(400).json({
            success: false,
            message: "User already exists with this email address"
        })
    }


    const user = await userModel.create({
        email,
        name,
        password
    })      

    const token = jwt.sign({userId: user._id}, process.env.JWT_SECRET, { expiresIn: "3d" })

    res.cookie("token", token)

     res.status(201).json({
        user: {
            _id: user._id,
            email: user.email,
            name: user.name
        },
        token
    })

    // await sendRegistrationEmail(user.email, user.name)
    
}

const userLogin = async (req, res) => {
    const {email, password} = req.body

    const isUserExist = await userModel.findOne({ email }).select("+password")

    if (!isUserExist) {
        return res.status(400).json({
            success: false,
            message: "Invalid email or password"
        })
    }

    const isPasswordMatch = await isUserExist.comparePassword(password)

    if (!isPasswordMatch) {
        return res.status(400).json({
            success: false,
            message: "Invalid email or password"
        })
    }

    const token = jwt.sign({userId: isUserExist._id}, process.env.JWT_SECRET, { expiresIn: "3d" })

    res.cookie("token", token)

        res.status(200).json({  
        user: {
            _id: isUserExist._id,
            email: isUserExist.email,
            name: isUserExist.name  
        },
        token
    })  

}

    
module.exports = { userRegister, userLogin };