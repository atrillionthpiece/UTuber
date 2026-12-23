/**
 
 */

import mongoose, {Schema} from "mongoose";

//new schema is a method in which we provide some object
const UserSchema = new Schema(
    {
        username: {
            typr: String,
            trim: true,
            unique: true,
            required: true,
            index: true
        }, 
        email: {
            type: String,
            trim:true,
            required: true,
            isemail: true,
            lowercase:true,
            unique:true
        }, 
        fullname:{
            type: String,
            trim:true,
            required: true,
            lowercase:true
        },
        avatar:{
            type : String,//cloudinary url
            required:true
        }, 
        coverImage : {
            type : string, //cloudnary url
            required: true
        },
        watchhistory:[
            //object inside an array
            {
                type : Schema.types.ObjectId,
                ref: "Video"
            }
        ],
        password:{
            type:string,
            required: [true, "password is required"]
        },
        refreshToken:{
            type: string
        }
    },
    {
        timestamps:true
    }
)

//we will never refer UserSchema we will always refer user back. 
export const User = mongoose.model("User", UserSchema);