import mongoose, {Schema} from "mongoose";

const PlaylistsSchema= new Schema(
    {
        name:{
            type:String,
            required:true
        },
        description:{
            type:String,
            required:true
        },
        video: [
            {
                type : Schema.Types.ObjectId,
                ref: "Video"
            }
        ]
    },
    {
        timestamps:true
    }
)

export const Playlists = mongoose.model("Playlists", PlaylistsSchema);