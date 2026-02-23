import jwt from "jsonwebtoken"

export const generateToken = (userId, res)=>{

    const token = jwt.sign({userId},process.env.JWT_SECRET,{expiresIn:"7d"}

    )
    
    res.cookie("jwt",token,{
        maxAge: 7* 24 * 60 * 60 * 1000, //this has to be in milliseconds only

        httpOnly:true,// prevents token being accessed from js and only makes it accessible using http
        secure:process.env.NODE_ENV !== "development",
        sameSite:"strict"
       
    })

    return token;

} 