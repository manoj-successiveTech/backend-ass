import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGOOSE_URL as string);
    } catch (error) {
        console.error("Database connection error:", error);
        throw error;
    }
}



export default connectDB;