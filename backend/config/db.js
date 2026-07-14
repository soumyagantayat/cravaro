import mongoose from "mongoose";

export const connectDB = async () => {
        await mongoose.connect('mongodb+srv://soumya:soumyabablijg@soumya.u8pd6iu.mongodb.net/cravaro').then(()=>console.log("DB Connected"));
}