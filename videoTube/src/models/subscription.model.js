import mongoose, {Schema} from "mongoose";

const SubcriptionSchema = new Schema(
    {
        subscriber:{
            type: Schema.Types.ObjectId, //who is subscribing
            ref: "user"
        },
        channel :{
            type : Schema.Types.ObjectId, //to whom we are subscribing 
            ref: "user"
        }
    },
    {
        timestamp:true
    }
)

export const Subscription = mongoose.model("Subscription", SubcriptionSchema);