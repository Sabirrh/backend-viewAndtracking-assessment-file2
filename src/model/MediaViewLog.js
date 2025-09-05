import mongoose from "mongoose";

const mediaViewLogSchema = new mongoose.Schema({
    media_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'MediaAsset',
        required: true
    },
    viewed_by_id: {
        type: String
    },
    timestamp:{
        type: Date,
        default: Date.now
    }

});
export default mongoose.model("MediaViewLog", mediaViewLogSchema);
