import { generateToken } from "../lib/util.js"
import User from "../models/user.model.js"
import bcrypt from "bcryptjs"


export const signup = async (req,res)=>{
    const{fullName,email,password}= req.body
    try {

        if(password.length < 6){
            return res.status(400).json({message: "password ust be of 6 letters"})
        }

        const user = await User.findOne({email});

        if(user) return res.status(400).json({message: "user already exists"})
        
        const salt= await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt)

        const newUser = new User ({

            fullName:fullName,
            email:email,
            password:hashedPassword

        })

        if(newUser){
            generateToken(newUser._id,res);
            await newUser.save();

            res.status(201).json({

                _id:newUser._id,
                fullName: newUser.fullName,
                email: newUser.email,
                profile_picture:newUser.profile_picture

            });

        }
        else{
            res.status(400).json({message:"invalid user"})
        }

        

        
    } catch (error) {
        console.log("error in signup",error.message);
        return res.status(500).json({message:"internal server error"})
        
        
    }

    }
    
    
    
export const login = async (req,res)=>{

    const{email,password}= req.body


    try {
        const user= await User.findOne({email})

        if(!user) return res.status(400).json({message:"invalid credentials"})

        const ispassword= await bcrypt.compare(password,user.password)
        if(!ispassword) return res.status(400).json({message:"invalid credentials"})

        generateToken(user._id,res)

        res.status(200).json({
            _id:user._id,
            fullName:user.fullName,
            email:user.email,
            profile_picture:user.profile_picture
        })
        
    } catch (error) {

        console.log("error in login ",error.message);
        res.status(500).json({message:"internal server error"})
        


        
    }


}




export const logout = (req,res)=>{
try {
    res.cookie("jwt","",{maxAge:0})
    res.status(200).json({message:"logged out successfully"})
    
} catch (error) {

    console.log("cant logout",error.message);
    res.status(500).json({message:"internal server error"})
    
    
}
}


export const updateProfile= async (req,req)=>{
    
}
