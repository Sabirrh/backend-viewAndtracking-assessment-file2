import mongoose from "mongoose";


const MediaAssetSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    type:{
        type:String,
        enum:['video','audio','image'],
    },
    file_url:{
        type:String,
    },
    created_at:{
        type:Date,
        default:Date.now
    }
});

export default mongoose.model("Media", MediaAssetSchema);