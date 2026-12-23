import mongoose, {Schema} from "mongoose";

const likesShema = new Schema(
    {
        comment:[
            {
                type: Schema.Types.ObjectId,
                ref:"comment"
            }
        ],
        vide: [
            {
                type: Schema.Types.ObjectId,
                ref: "video"
            }
        ],
        tweet: [
            {
                type: Schema.Types.ObjectId,
                ref: "tweet"
            }
        ],
        likedBy:{
            type : Schema.Types.ObjectId,
            ref: "user"
        }
    },
    {
        timestamp:true
    }
)

export const Likes = mongoose.model("Likes", likesShema);