/**
 
 */

import mongoose, {Schema} from "mongoose";
import jwt from "jsonwebtoken";
import { configDotenv } from "dotenv";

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

userSchema.methods.generateAccessToken = function (){
    //short lived access token.
    jwt.sign({
        _id : this._id,
        email: this.email,
        username: this.username,
        fullname: this.fullname
    }, 
    process.env.ACCESS_TOKEN_SECRET,
    {
        expiresIn: process.env.ACCESS_TOKEN_EXPIRY
    }
)
}

userSchema.methods.generateRefreshToken = function (){
    //short lived access token.
    jwt.sign({
        _id : this._id
    }, 
    process.env.REFRESH_TOKEN_SECRET,
    {
        expiresIn: process.env.REFRESH_TOKEN_EXPIRY
    }
)
}

//we will never refer UserSchema we will always refer user back. 
export const User = mongoose.model("User", UserSchema);