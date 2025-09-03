import genToken from "../config/token.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

//Sign Up controllers

export const signUp = async (req, res) => {

    console.log("Request Body: ", req.body)
    const { name, userName, email, password } = req.body;
    
    try {
        // Validate user data

        if(!name || !userName || !email || !password){
            return res.status(400).json({messsage: "All fields are required"})
        }
        
        const existingUserEmail  = await User.findOne({email});

        if(existingUserEmail){
            return res.status(400).json({message: "User already exists"})
        }

        const existingUserName = await User.findOne({userName});

        if(existingUserName){
            return res.status(400).json({message: "User already exists"})
        }

        if(password.length < 6){
            return res.status(400).json({message: "Password must be at least 6 characters"})
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await User.create({
            name,
            userName,
            email,
            password: hashedPassword,
        })

        const token = await genToken(newUser._id)
        res.cookie('token', token, {
            httpOnly: true,
            sameSite: true,
            maxAge: 30*24*60*60*1000
        })
        

        return res.status(201).json({
            user: newUser,
            message: "User Created Successfully"
        })


        
    } catch (error) {
        res.status(500).json({message: "Internal Server Error"})
    }

}


//Sign In controllers

export const signIn = async (req, res) => {

    // Validate user data
    // verify whether user exists or not
    // bcrypt 

    const { userName, password } = req.body;

    if(!userName || !password){
        return res.status(400).json({message: "All fields required"})
    }

    const user = await User.findOne({userName})

    if(!user){
        return res.status(404).json({message:"User not found"})
    }

    const passwordMatch = await bcrypt.compare(password, user.password)

    if(!passwordMatch){
        return res.status(400).json({message: "Incorrect Password"})
    }

    const token = await genToken(user._id)
    console.log(token)
    res.cookie('token', token, {
        httpOnly: true,
        sameSite: true,
        maxAge: 30*24*60*60*1000
    })

    return res.status(200).json({message:"User Login Successful"})


    
    
    

}