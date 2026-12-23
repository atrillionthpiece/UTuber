import mongoose , {Schema} from "mongoose";

const TweetSchema = new Schema(
    {
        content:{
            type:String,
            required:true
        },
        owner :{
            type: Schema.Types.ObjectId,
            ref : "user"
        }
    },
    {
        timestamp:true
    }
)

export const Tweet = mongoose.model("Tweet", TweetSchema);