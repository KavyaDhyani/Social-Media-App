import User from "../models/user.model.js";

export const signUp = async (req, res) => {
    const { name, userName, email, password } = req.body;
    
    try {
        // Validate user data

        if(!name || !userName || !email || !password){
            return res.status(400).json({messsage: "All fields are required"})
        }
        
        const existingUserEmail  = await User.findOne(email);

        if(existingUserEmail){
            return res.status(400).json({message: "User already exists"})
        }

        const existingUserName = await User.findOne(userName);

        if(existingUserName){
            return res.status(400).json({message: "User already exists"})
        }

        if(password.length < 6){
            return res.status(400).json({message: "Password must be at least 6 characters"})
        }

        const newUser = await User.create({
            name,
            userName,
            email,
            password
        })

        return res.status(201).send(newUser);


        
    } catch (error) {
        res.status(500).json({message: "Internal Server Error"})
    }

}