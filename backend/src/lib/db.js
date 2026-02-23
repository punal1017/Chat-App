import mongoose from "mongoose";

export const connectDb= async()=>{
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`connection established: ${conn.connection.host}`);
        
    }
    catch(error){
        console.log("error while connecting", error);
        
    }
}