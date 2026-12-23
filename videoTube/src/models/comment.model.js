import mongoose, {Schema} from "mongoose";

const commentSchema =  new Schema(
    {
        content:{
            type:String,
            require: true
        },
        owner:{
            type: Schema.Types.ObjectId,
            ref:"user"
        },
        video: {
            type: Schema.Types.ObjectId,
            ref: "video"
        },
        tweet:{
            type: Schema.Types.ObjectId,
            required: true
        }
    },
    {
        timestamps:true
    }
)

export const Comment = mongoose.model("Comment", commentSchema);