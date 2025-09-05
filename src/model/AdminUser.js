import mongoose from "mongoose";


const AdminUserSchema = new mongoose.Schema({
    email: {
        type:String,
        required:true,
        unique:true
    },
    hashed_password: {
        type:String,
        required:true
    },
    created_at: {
        type:Date,
        default:Date.now
    }
});

export default mongoose.model("AdminUser", AdminUserSchema);